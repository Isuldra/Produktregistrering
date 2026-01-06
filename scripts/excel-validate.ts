import * as XLSX from "xlsx";
import { scanExcelStructure, readDataRows } from "./excel-scan.js";

/**
 * Excel Validering
 *
 * Validerer alle 48 obligatoriske felt med nulltoleranse.
 * Sjekker:
 * - Tomme obligatoriske felt
 * - Dropdown-validering
 * - Relevant innhold
 * - Ugyldige verdier (NA, XXX, TBD, etc.)
 */

const EXCEL_STRUCTURE = {
  DATA_START_ROW: 6,
};

// Ugyldige verdier som ikke er tillatt
const INVALID_VALUES = ["NA", "XXX", "TBD", "N/A", "na", "xxx", "tbd", "n/a"];

// Dropdown-validering (eksempel - må utvides basert på faktiske dropdowns)
const DROPDOWN_VALIDATION: Record<string, string[]> = {
  country_code: ["NO", "SE", "DK", "FI"],
  // Legg til flere dropdown-felter etter behov
};

export interface ValidationError {
  row: number;
  column: string;
  columnName: string;
  error: string;
  expected?: string;
  received?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: string[];
}

/**
 * Sjekker om en verdi er tom eller ugyldig
 */
function isEmptyOrInvalid(value: any): boolean {
  if (value === null || value === undefined) {
    return true;
  }

  const str = String(value).trim();

  if (str === "") {
    return true;
  }

  return INVALID_VALUES.includes(str);
}

/**
 * Validerer GTIN (Mod-10 checksum)
 */
function validateGTIN(gtin: string): { isValid: boolean; error?: string } {
  // Fjern whitespace
  const cleaned = gtin.replace(/\s/g, "");

  // Sjekk lengde
  if (!/^\d{8,14}$/.test(cleaned)) {
    return { isValid: false, error: "GTIN må være 8-14 siffer" };
  }

  // Mod-10 algoritme
  const digits = cleaned.split("").map(Number);
  const checkDigit = digits.pop()!;

  let sum = 0;
  for (let i = digits.length - 1; i >= 0; i--) {
    const multiplier = (digits.length - i) % 2 === 0 ? 1 : 3;
    sum += digits[i] * multiplier;
  }

  const calculatedCheckDigit = (10 - (sum % 10)) % 10;

  if (calculatedCheckDigit !== checkDigit) {
    return { isValid: false, error: "Ugyldig GTIN kontrollsiffer" };
  }

  return { isValid: true };
}

/**
 * Validerer spesifikasjon (må inneholde enhet)
 */
function validateSpecification(spec: string): {
  isValid: boolean;
  error?: string;
} {
  const units = ["liter", "ml", "cl", "cm", "mm", "kg", "g", "stk", "m²", "m³"];
  const lowerSpec = spec.toLowerCase();

  const hasUnit = units.some((unit) => lowerSpec.includes(unit));

  if (!hasUnit) {
    return { isValid: false, error: "Mangler måleenhet (liter, cm, etc.)" };
  }

  return { isValid: true };
}

/**
 * Validerer dropdown-verdi
 */
function validateDropdown(
  columnName: string,
  value: any
): { isValid: boolean; error?: string } {
  const allowedValues = DROPDOWN_VALIDATION[columnName];

  if (!allowedValues) {
    return { isValid: true }; // Ingen dropdown-validering for denne kolonnen
  }

  const str = String(value).trim();

  if (!allowedValues.includes(str)) {
    return {
      isValid: false,
      error: `Ugyldig verdi. Tillatte verdier: ${allowedValues.join(", ")}`,
    };
  }

  return { isValid: true };
}

/**
 * Validerer en enkelt datarad
 */
function validateRow(
  rowData: Record<string, any>,
  rowIndex: number,
  structure: ReturnType<typeof scanExcelStructure>,
  headers: Map<string, string>
): ValidationError[] {
  const errors: ValidationError[] = [];

  // Sjekk alle obligatoriske felt
  structure.requiredFields.forEach((isRequired, columnLetter) => {
    if (!isRequired) {
      return; // Ikke obligatorisk, hopp over
    }

    const headerName = headers.get(columnLetter) || "Ukjent";
    const dbField = structure.columnMapping.get(columnLetter);
    const value = dbField ? rowData[dbField] : undefined;

    // Sjekk om felt er tomt eller ugyldig
    if (isEmptyOrInvalid(value)) {
      errors.push({
        row: rowIndex,
        column: columnLetter,
        columnName: headerName,
        error: "Obligatorisk felt mangler",
        expected: "En verdi (ikke tom, NA, XXX, TBD, etc.)",
        received:
          value === undefined || value === null ? "(tom)" : String(value),
      });
      return;
    }

    // Spesifikk validering basert på felt-type
    if (dbField === "gtin") {
      const gtinResult = validateGTIN(String(value));
      if (!gtinResult.isValid) {
        errors.push({
          row: rowIndex,
          column: columnLetter,
          columnName: headerName,
          error: gtinResult.error || "Ugyldig GTIN",
          received: String(value),
        });
      }
    }

    if (dbField === "specification_b") {
      const specResult = validateSpecification(String(value));
      if (!specResult.isValid) {
        errors.push({
          row: rowIndex,
          column: columnLetter,
          columnName: headerName,
          error: specResult.error || "Ugyldig spesifikasjon",
          received: String(value),
        });
      }
    }

    // Valider dropdown hvis relevant
    if (dbField && DROPDOWN_VALIDATION[dbField]) {
      const dropdownResult = validateDropdown(dbField, value);
      if (!dropdownResult.isValid) {
        errors.push({
          row: rowIndex,
          column: columnLetter,
          columnName: headerName,
          error: dropdownResult.error || "Ugyldig dropdown-verdi",
          received: String(value),
        });
      }
    }
  });

  return errors;
}

/**
 * Validerer hele Excel-filen
 */
export function validateExcelFile(filePath: string): ValidationResult {
  console.log(`\n✅ Validerer Excel-fil: ${filePath}\n`);

  try {
    const structure = scanExcelStructure(filePath);
    const workbook = XLSX.readFile(filePath);
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const dataRows = readDataRows(worksheet, structure.columnMapping);

    const allErrors: ValidationError[] = [];

    // Valider hver datarad
    dataRows.forEach((rowData, index) => {
      const rowNumber = EXCEL_STRUCTURE.DATA_START_ROW + index;
      const headers = structure.headers;
      const errors = validateRow(rowData, rowNumber, structure, headers);
      allErrors.push(...errors);
    });

    const isValid = allErrors.length === 0;

    console.log(`\n📊 Valideringsresultat:`);
    console.log(`- Totalt antall produkter: ${dataRows.length}`);
    console.log(`- Feil funnet: ${allErrors.length}`);

    if (allErrors.length > 0) {
      console.log(`\n❌ Feil:`);
      allErrors.forEach((error, index) => {
        console.log(
          `\n${index + 1}. Rad ${error.row}, Kolonne ${error.column} (${
            error.columnName
          }):`
        );
        console.log(`   Feil: ${error.error}`);
        if (error.expected) {
          console.log(`   Forventet: ${error.expected}`);
        }
        if (error.received) {
          console.log(`   Mottatt: ${error.received}`);
        }
      });
    } else {
      console.log(`\n✅ Alle produkter er gyldige!\n`);
    }

    return {
      isValid,
      errors: allErrors,
      warnings: [],
    };
  } catch (error) {
    console.error("❌ Feil ved validering:", error);
    throw error;
  }
}

// Hvis kjørt direkte (Bun støtter import.meta.main)
// @ts-ignore - Bun extension
if (import.meta.main) {
  const filePath = process.argv[2];

  if (!filePath) {
    console.error(
      "Bruk: bun run scripts/excel-validate.ts <path-to-excel-file>"
    );
    process.exit(1);
  }

  const result = validateExcelFile(filePath);
  process.exit(result.isValid ? 0 : 1);
}
