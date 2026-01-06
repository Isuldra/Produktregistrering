# Scripts

Denne mappen inneholder utility scripts for Excel-kartlegging og validering.

## Excel Scanning

### `excel-scan.ts`

Kartlegger Excel-filens struktur og mapper kolonner til database-felter.

**Bruk:**
```bash
bun run excel:scan <path-to-excel-file>
```

**Funksjoner:**
- Identifiserer obligatoriske felt (rad 3)
- Leser headers (rad 5)
- Mapper kolonner til database-felter
- Viser struktur og mapping

**Eksempel:**
```bash
bun run excel:scan test-files/product-registration.xlsx
```

## Excel Validation

### `excel-validate.ts`

Validerer alle 48 obligatoriske felt med nulltoleranse.

**Bruk:**
```bash
bun run excel:validate <path-to-excel-file>
```

**Validerer:**
- Tomme obligatoriske felt
- Dropdown-validering
- GTIN mod-10 checksum
- Spesifikasjon (måleenhet)
- Ugyldige verdier (NA, XXX, TBD, etc.)
- Relevant innhold

**Eksempel:**
```bash
bun run excel:validate test-files/product-registration.xlsx
```

**Output:**
- Detaljert feilrapport per produkt
- Radnummer og kolonne for hver feil
- Forventet vs mottatt verdi
- Exit code 0 ved suksess, 1 ved feil

## Column Mapping

Se `shared/schemas/column-mapping.ts` for database mapping struktur.
