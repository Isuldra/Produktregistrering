import * as XLSX from "xlsx";
import { z } from "zod";

/**
 * Excel Column Mapping og Scanning
 *
 * Dette skriptet:
 * 1. Kartlegger Excel-filens struktur
 * 2. Identifiserer obligatoriske felt (rad 3)
 * 3. Leser headers (rad 5)
 * 4. Mapper kolonner til database-felter
 */

// Excel struktur (fra dokumentasjon)
const EXCEL_STRUCTURE = {
  REQUIRED_ROW: 3, // Rad 3: Identifiserer obligatoriske felt (markert med *)
  HEADER_ROW: 5, // Rad 5: Headers (kolonnenavn)
  DATA_START_ROW: 6, // Rad 6+: Datarader (hver rad = ett produkt)
};

// Kolonne-mapping til database-felter
export const COLUMN_MAPPING = {
  // Basis produktdata
  GTIN: "gtin",
  Produsentnummer: "manufacturer_number",
  Produktnavn: "product_name",
  Spesifikasjon: "specification_b",
  Beskrivelse: "description_c",
  "Kortnavn (NO)": "short_name_no",
  Land: "country_code",
  Lisensnummer: "license_number",
  // ... flere kolonner etter behov
} as const;

// Zod schema for validering
export const ExcelRowSchema = z.object({
  gtin: z.string().min(8).max(14),
  manufacturer_number: z.string().min(1),
  product_name: z.string().min(1),
  specification_b: z.string().min(1),
  description_c: z.string().min(1),
  short_name_no: z.string().max(30).optional(),
  country_code: z.enum(["NO", "SE", "DK", "FI"]),
  license_number: z.string().optional(),
});

export type ExcelRow = z.infer<typeof ExcelRowSchema>;

/**
 * Identifiserer obligatoriske felt fra rad 3
 */
export function identifyRequiredFields(
  worksheet: XLSX.WorkSheet,
  rowIndex: number = EXCEL_STRUCTURE.REQUIRED_ROW
): Map<string, boolean> {
  const requiredFields = new Map<string, boolean>();
  const range = XLSX.utils.decode_range(worksheet["!ref"] || "A1");

  // Scan gjennom alle kolonner i rad 3
  for (let col = range.s.c; col <= range.e.c; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: rowIndex - 1, c: col });
    const cell = worksheet[cellAddress];

    if (cell && cell.v) {
      const value = String(cell.v).trim();
      // Sjekk om cellen inneholder * (obligatorisk markør)
      const isRequired = value.includes("*") || value.endsWith("*");
      const columnLetter = XLSX.utils.encode_col(col);
      requiredFields.set(columnLetter, isRequired);
    }
  }

  return requiredFields;
}

/**
 * Leser headers fra rad 5
 */
export function readHeaders(
  worksheet: XLSX.WorkSheet,
  rowIndex: number = EXCEL_STRUCTURE.HEADER_ROW
): Map<string, string> {
  const headers = new Map<string, string>();
  const range = XLSX.utils.decode_range(worksheet["!ref"] || "A1");

  for (let col = range.s.c; col <= range.e.c; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: rowIndex - 1, c: col });
    const cell = worksheet[cellAddress];

    if (cell && cell.v) {
      const headerName = String(cell.v).trim().replace(/\*/g, ""); // Fjern * fra header-navn
      const columnLetter = XLSX.utils.encode_col(col);
      headers.set(columnLetter, headerName);
    }
  }

  return headers;
}

/**
 * Kartlegger Excel-filens struktur
 */
export interface ExcelStructure {
  requiredFields: Map<string, boolean>;
  headers: Map<string, string>;
  columnMapping: Map<string, string>;
  dataRowCount: number;
}

export function scanExcelStructure(filePath: string): ExcelStructure {
  const workbook = XLSX.readFile(filePath);
  const worksheet = workbook.Sheets[workbook.SheetNames[0]];

  if (!worksheet["!ref"]) {
    throw new Error("Excel-filen er tom eller har ugyldig struktur");
  }

  // Identifiser obligatoriske felt
  const requiredFields = identifyRequiredFields(worksheet);

  // Les headers
  const headers = readHeaders(worksheet);

  // Opprett kolonne-mapping (header navn -> database felt)
  const columnMapping = new Map<string, string>();
  headers.forEach((headerName, columnLetter) => {
    // Finn tilsvarende database-felt fra COLUMN_MAPPING
    const dbField = Object.entries(COLUMN_MAPPING).find(
      ([excelHeader]) => excelHeader.toLowerCase() === headerName.toLowerCase()
    )?.[1];

    if (dbField) {
      columnMapping.set(columnLetter, dbField);
    }
  });

  // Tell datarader
  const range = XLSX.utils.decode_range(worksheet["!ref"]);
  const dataRowCount = Math.max(
    0,
    range.e.r - EXCEL_STRUCTURE.DATA_START_ROW + 1
  );

  return {
    requiredFields,
    headers,
    columnMapping,
    dataRowCount,
  };
}

/**
 * Leser alle datarader fra Excel
 */
export function readDataRows(
  worksheet: XLSX.WorkSheet,
  columnMapping: Map<string, string>,
  startRow: number = EXCEL_STRUCTURE.DATA_START_ROW
): Array<Record<string, any>> {
  const rows: Array<Record<string, any>> = [];
  const range = XLSX.utils.decode_range(worksheet["!ref"] || "A1");

  for (let row = startRow - 1; row <= range.e.r; row++) {
    const rowData: Record<string, any> = {};
    let hasData = false;

    columnMapping.forEach((dbField, columnLetter) => {
      const colIndex = XLSX.utils.decode_col(columnLetter);
      const cellAddress = XLSX.utils.encode_cell({ r: row, c: colIndex });
      const cell = worksheet[cellAddress];

      if (cell && cell.v !== undefined && cell.v !== null && cell.v !== "") {
        rowData[dbField] = cell.v;
        hasData = true;
      }
    });

    if (hasData) {
      rows.push(rowData);
    }
  }

  return rows;
}

/**
 * Main function for scanning Excel-fil
 */
export function scanExcelFile(filePath: string) {
  console.log(`\n📊 Scanning Excel-fil: ${filePath}\n`);

  try {
    const structure = scanExcelStructure(filePath);

    console.log("📋 Struktur funnet:");
    console.log(
      `- Obligatoriske felt: ${
        Array.from(structure.requiredFields.values()).filter(Boolean).length
      }`
    );
    console.log(`- Headers: ${structure.headers.size}`);
    console.log(`- Kolonne-mapping: ${structure.columnMapping.size}`);
    console.log(`- Datarader: ${structure.dataRowCount}\n`);

    console.log("📝 Headers:");
    structure.headers.forEach((header, col) => {
      const isRequired = structure.requiredFields.get(col)
        ? " [OBLIGATORISK]"
        : "";
      console.log(`  ${col}: ${header}${isRequired}`);
    });

    console.log("\n🗺️ Kolonne-mapping til database:");
    structure.columnMapping.forEach((dbField, col) => {
      const headerName = structure.headers.get(col) || "Ukjent";
      console.log(`  ${col} (${headerName}) -> ${dbField}`);
    });

    // Les datarader
    const workbook = XLSX.readFile(filePath);
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const dataRows = readDataRows(worksheet, structure.columnMapping);

    console.log(`\n📦 Datarader funnet: ${dataRows.length}`);

    return {
      structure,
      dataRows,
    };
  } catch (error) {
    console.error("❌ Feil ved scanning av Excel-fil:", error);
    throw error;
  }
}

// Hvis kjørt direkte (Bun støtter import.meta.main)
// @ts-ignore - Bun extension
if (import.meta.main) {
  const filePath = process.argv[2];

  if (!filePath) {
    console.error("Bruk: bun run scripts/excel-scan.ts <path-to-excel-file>");
    process.exit(1);
  }

  scanExcelFile(filePath);
}
