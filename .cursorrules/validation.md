# Valideringsregler - Komplett Oversikt

**⚠️ KRITISK:** Excel-validering krever 100% nøyaktighet. Nulltoleranse for valideringsfeil.

---

## Obligatoriske Felter

**Alle felter merket med rød \* må være utfylt**

**Ingen celler kan inneholde ugyldige verdier:**

- "NA"
- "XXX"
- "TBD"
- "N/A"
- Tomme celler
- Plassholder-tekst
- Whitespace-only

---

## GTIN-validering

| Regel                      | Feilmelding                   |
| -------------------------- | ----------------------------- |
| Mod-10 sjekk               | "Ugyldig GTIN kontrollsiffer" |
| 8, 12, 13, eller 14 siffer | "GTIN må være 8-14 siffer"    |

**Støtte for:**

- GTIN-8
- GTIN-12
- GTIN-13
- GTIN-14

**Sanity-check:** Mot flerlandsregister (FI, DK, SE, NO)

---

## Produsentnummer

| Regel    | Feilmelding                  |
| -------- | ---------------------------- |
| Ikke tom | "Produsentnummer er påkrevd" |

**DoC-validering:** Produsentnummer må finnes i DoC PDF hvis DoC er vedlagt

---

## Produktnavn

| Regel              | Feilmelding                        |
| ------------------ | ---------------------------------- |
| Ikke tom           | "Produktnavn er påkrevd"           |
| Ikke ugyldig tekst | "Ikke godkjent tekst (NA/XXX/TBD)" |

---

## Spesifikasjon (Kolonne B)

| Regel              | Feilmelding                           |
| ------------------ | ------------------------------------- |
| Må inneholde enhet | "Mangler måleenhet (liter, cm, etc.)" |
| Ikke ugyldig tekst | "Ikke godkjent tekst (NA/XXX/TBD)"    |

**Godkjente enheter:**

- liter
- ml
- cl
- cm
- mm
- kg
- g
- stk
- m²
- m³

---

## Beskrivelse (Kolonne C)

| Regel              | Feilmelding                        |
| ------------------ | ---------------------------------- |
| Ikke tom           | "Beskrivelse er påkrevd"           |
| Ikke ugyldig tekst | "Ikke godkjent tekst (NA/XXX/TBD)" |

---

## Norsk kortnavn

| Regel        | Feilmelding                 |
| ------------ | --------------------------- |
| Maks 30 tegn | "Maksimalt 30 tegn tillatt" |

---

## Land

| Regel       | Feilmelding        |
| ----------- | ------------------ |
| NO/SE/DK/FI | "Ugyldig landkode" |

**Godkjente landkoder:**

- NO (Norge)
- SE (Sverige)
- DK (Danmark)
- FI (Finland)

---

## Produktbilde

### Tekniske krav (automatisk validering)

| Regel              | Feilmelding                         |
| ------------------ | ----------------------------------- |
| Min 1000×1000 px   | "Minimum dimensjoner: 1000×1000 px" |
| Kvadratisk (1:1)   | "Bildet må være kvadratisk (1:1)"   |
| Hvit bakgrunn ≥80% | "Hvit bakgrunn kreves (≥80%)"       |
| JPEG-format        | "Må være JPEG-format"               |

**Detaljerte krav:**

- Minimum dimensjoner: 1000×1000 px
- Optimalt: 2400×2400 px
- SKAL være kvadratisk (høyde = bredde, maks 1px differanse)
- Hvit bakgrunn: ≥80% av kant-pixler må være hvite (RGB > 240)
- Format: JPEG

**Implementering:**

- Frontend: Canvas API for rask førstesjekk
- Backend: Sharp.js for serverside validering

---

## DoC (Declaration of Conformity)

### Valideringsregler

| Regel                      | Feilmelding                         |
| -------------------------- | ----------------------------------- |
| PDF vedlagt hvis avkrysset | "DoC mangler i innsendingen"        |
| GTIN finnes i PDF          | "GTIN ikke funnet i DoC"            |
| Produsentnr finnes i PDF   | "Produsentnummer ikke funnet i DoC" |
| Gyldighetsperiode          | "Gyldighetsperiode ikke funnet"     |

### Valideringsprosess

Hvis DoC er krysset av som vedlagt:

1. **Sjekk at PDF er faktisk vedlagt**

   - Valider at filen eksisterer
   - Valider at filen er PDF-format

2. **Ekstraher tekst fra PDF**

   - Bruk `pdf-parse` for å ekstrahere tekst
   - Regex for GTIN: `\b\d{8,14}\b`
   - Fuzzy matching for produsentnummer
   - Regex for gyldighetsperiode ("valid until", "gyldig til", etc.)

3. **Valider innhold:**

   - GTIN finnes i dokumentet
   - Produsentnummer matcher
   - Gyldighetsperiode er angitt (valid until/gyldig til + dato)

4. **Ved avvik:**
   - Varsle både internt til CM og leverandør
   - Generer detaljert feilmelding med spesifikke funn

### Eksempel på feilmelding

```
DoC (DECLARATION OF CONFORMITY):
- GTIN 7046283745628 finnes ikke i det vedlagte DoC-dokumentet
- Gyldighetsperiode mangler
```

---

## Excel-struktur

**Fast struktur (60 kolonner A-BH):**

- **Rad 3:** Identifiserer obligatoriske felt (markert med `*`)
- **Rad 5:** Headers (kolonnenavn)
- **Rad 6+:** Datarader (hver rad = ett produkt)

**48 obligatoriske felt** må valideres per datarad.

---

## Valideringsrapport

**Detaljert feilrapport per produkt må inneholde:**

- Radnummer
- Kolonnenavn
- Hva som mangler/er feil
- Forventet format
- Eksempel på korrekt verdi (hvis relevant)

**Eksempel på feilrapport:**

```
Produkt på rad 6:
- Kolonne B (Spesifikasjon): Mangler måleenhet
  Forventet: "500 ml" eller "10 stk"
  Mottatt: "500"
- Kolonne D (Lisensnummer): Obligatorisk felt mangler
  Forventet: Et gyldig lisensnummer
  Mottatt: (tom)
```

---

## Nulltoleranse-prinsipp

**⚠️ KRITISK:**

- **100% nøyaktighet** på å identifisere manglende obligatoriske felt
- **0% falske positiver** (korrekte data må ALDRI avvises)
- **0% falske negativer** (manglende data må ALLTID fanges opp)
- Eksport av produktdata blokkeres ved ett eneste avvik
- 100% korrekte produktdata er obligatorisk for MDR-compliance

**En feil her = brudd på MDR-compliance = inakseptabelt**

---

## Test-coverage krav

**For Excel-validering må test-coverage inkludere:**

- Alle 48 obligatoriske felt individuelt
- Kombinasjoner av manglende felt
- Alle typer ugyldige verdier ("NA", "XXX", "TBD", "N/A", tomme celler, whitespace)
- Edge cases: spesialtegn, feil datatyper, formatering
- Excel-formatering: merged cells, formaterte celler, etc.
- Virkelige leverandør-filer (20+ test-filer)

**Se `apes.md` for POC-krav til Excel-validering.**
