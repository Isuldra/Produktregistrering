# Test Files Guide

## Struktur

Test-filer er organisert i undermapper for enkel oversikt:

```
test-files/
├── excel/          # Excel-filer for testing
├── pdf/            # PDF-filer (DoC) for testing
└── images/         # Bilder for bildevalidering
```

## Excel Test-filer

**Plasser Excel-filer i `test-files/excel/`**

**Bruk:**

```bash
# Scan Excel-fil
bun run excel:scan test-files/excel/product-registration.xlsx

# Valider Excel-fil
bun run excel:validate test-files/excel/product-registration.xlsx
```

**Eksempel-filer som trengs for FASE 0 POC:**

- `happy-path.xlsx` - Alle felter korrekt utfylt
- `missing-fields.xlsx` - Manglende obligatoriske felt
- `invalid-values.xlsx` - Ugyldige verdier (NA, XXX, TBD)
- `edge-cases.xlsx` - Spesialtegn, formatering, merged cells
- `real-supplier-*.xlsx` - Virkelige filer fra leverandører (20+)

## PDF Test-filer

**Plasser PDF-filer i `test-files/pdf/`**

**For DoC-parsing testing:**

- Forskjellige DoC-formater fra leverandører
- PDF-er med GTIN, produsentnummer, gyldighetsperiode
- Edge cases (skannet PDF, OCR-tekst, etc.)

## Image Test-filer

**Plasser bilder i `test-files/images/`**

**For bildevalidering testing:**

- Korrekte bilder (1000×1000+, kvadratisk, hvit bakgrunn)
- Feil bilder (for liten, ikke kvadratisk, farget bakgrunn)
- Ugyldige formater

## Viktig: Sikkerhet

⚠️ **Test-filer kan inneholde sensitiv data og er IKKE committet til git.**

Alle filer i `test-files/` (bortsett fra README.md) er ignorert i `.gitignore`.

**Ikke commit:**

- Test-filer med faktisk produktdata
- Filer fra leverandører med sensitiv informasjon
- Eksempel-filer med personopplysninger

**Kan commit (hvis ønskelig):**

- Syntetiske test-filer uten sensitiv data
- Tomme eksempel-filer for dokumentasjon

## FASE 0 POC Testing

For FASE 0 POC-testing trenger vi:

1. **Excel-validering:**

   - 20+ virkelige Excel-filer fra leverandører
   - Test-filer med alle edge cases

2. **DoC PDF-parsing:**

   - 10-15 virkelige DoC-dokumenter fra forskjellige leverandører

3. **Bildevalidering:**
   - 10+ eksempel-bilder fra leverandører

## Tips

- Organiser filer etter leverandør: `test-files/excel/supplier-name/`
- Bruk beskrivende navn: `test-files/excel/missing-gtin-field.xlsx`
- Dokumenter spesielle test-cases i filnavnet
