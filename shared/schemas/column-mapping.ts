/**
 * Database Column Mapping
 *
 * Mapper Excel-kolonner til database-felter
 */

export interface ColumnMapping {
  excelColumn: string; // Excel kolonne (A, B, C, etc.)
  excelHeader: string; // Excel header-navn
  dbField: string; // Database feltnavn
  dbTable: string; // Database tabellnavn
  isRequired: boolean; // Er dette et obligatorisk felt?
  validationType?:
    | "gtin"
    | "specification"
    | "dropdown"
    | "date"
    | "text"
    | "number";
  dropdownValues?: string[]; // Tillatte verdier for dropdown
  maxLength?: number; // Maks lengde for tekstfelt
  pattern?: string; // Regex pattern for validering
}

/**
 * Komplett mapping av Excel-kolonner til database
 *
 * Basert på Excel-struktur med 60 kolonner (A-BH)
 * og 48 obligatoriske felt
 */
export const DATABASE_COLUMN_MAPPING: ColumnMapping[] = [
  // Basis produktdata
  {
    excelColumn: "A",
    excelHeader: "GTIN",
    dbField: "gtin",
    dbTable: "products",
    isRequired: true,
    validationType: "gtin",
  },
  {
    excelColumn: "B",
    excelHeader: "Produsentnummer",
    dbField: "manufacturer_number",
    dbTable: "products",
    isRequired: true,
    validationType: "text",
  },
  {
    excelColumn: "C",
    excelHeader: "Produktnavn",
    dbField: "product_name",
    dbTable: "products",
    isRequired: true,
    validationType: "text",
  },
  {
    excelColumn: "D",
    excelHeader: "Spesifikasjon",
    dbField: "specification_b",
    dbTable: "products",
    isRequired: true,
    validationType: "specification",
  },
  {
    excelColumn: "E",
    excelHeader: "Beskrivelse",
    dbField: "description_c",
    dbTable: "products",
    isRequired: true,
    validationType: "text",
  },
  {
    excelColumn: "F",
    excelHeader: "Kortnavn (NO)",
    dbField: "short_name_no",
    dbTable: "products",
    isRequired: false,
    validationType: "text",
    maxLength: 30,
  },
  {
    excelColumn: "G",
    excelHeader: "Land",
    dbField: "country_code",
    dbTable: "products",
    isRequired: true,
    validationType: "dropdown",
    dropdownValues: ["NO", "SE", "DK", "FI"],
  },
  {
    excelColumn: "H",
    excelHeader: "Lisensnummer",
    dbField: "license_number",
    dbTable: "products",
    isRequired: false,
    validationType: "text",
  },
  // ... Legg til flere kolonner etter behov
  // Dette må utvides til alle 60 kolonner basert på faktisk Excel-struktur
];

/**
 * Henter mapping for en spesifikk Excel-kolonne
 */
export function getMappingForColumn(
  excelColumn: string
): ColumnMapping | undefined {
  return DATABASE_COLUMN_MAPPING.find((m) => m.excelColumn === excelColumn);
}

/**
 * Henter mapping for et database-felt
 */
export function getMappingForDbField(
  dbField: string
): ColumnMapping | undefined {
  return DATABASE_COLUMN_MAPPING.find((m) => m.dbField === dbField);
}

/**
 * Henter alle obligatoriske felt
 */
export function getRequiredFields(): ColumnMapping[] {
  return DATABASE_COLUMN_MAPPING.filter((m) => m.isRequired);
}

/**
 * Mapper Excel-rad til database-objekt
 */
export function mapExcelRowToDb(
  excelRow: Record<string, any>,
  columnMapping: ColumnMapping[]
): Record<string, any> {
  const dbRecord: Record<string, any> = {};

  columnMapping.forEach((mapping) => {
    const excelValue = excelRow[mapping.excelHeader];

    if (excelValue !== undefined && excelValue !== null && excelValue !== "") {
      dbRecord[mapping.dbField] = excelValue;
    }
  });

  return dbRecord;
}
