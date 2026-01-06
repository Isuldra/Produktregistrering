# APENE - High-Risk Components (Build First)

**⚠️ KRITISK:** Disse må testes og bevises fungerer før vi bygger infrastruktur og UI.

## POC FASE 0: "Tren apene" (1 uke)

**GO/NO-GO beslutning etter denne fasen!**

---

## 🐵 APE 1: DoC PDF-parsing

**Risiko:** HØY  
**Hvorfor kritisk:** PDF-er fra leverandører kan ha mange formater. Kan vi ekstrahere GTIN, produsentnr og gyldighet pålitelig?

### POC Leveranse (1 dag)

**Mål:** Bevise at vi kan ekstrahere strukturert data fra leverandørers DoC-dokumenter.

**Teknisk implementering:**

- Minimal Node.js script med `pdf-parse`
- Test mot 10-15 virkelige DoC-dokumenter fra forskjellige leverandører

**Ekstraher:**

- GTIN: Regex `\b\d{8,14}\b`
- Produsentnummer: Fuzzy matching mot kjente mønstre
- Gyldighetsperiode: Regex for dato-formater ("valid until", "gyldig til", etc.)

### Suksesskriterier

- [ ] Parser minst **85%** av test-dokumentene korrekt
- [ ] Falske positiver < 5%
- [ ] Parsing-tid < 3 sekunder per dokument

### Fallback hvis mislykkes

Manuell gjennomgang av DoC med AI-assistert ekstraksjon

### Valideringskrav (når integrert)

Hvis DoC (Declaration of Conformity) er krysset av som vedlagt:

- Sjekk at PDF er faktisk vedlagt
- Ekstraher tekst fra PDF og valider:
  - GTIN finnes i dokumentet
  - Produsentnummer matcher
  - Gyldighetsperiode er angitt (valid until/gyldig til + dato)
- Ved avvik: varsle både internt til CM og leverandør

---

## 🐵 APE 2: ODBC-integrasjon (Jeeves)

**Risiko:** MEDIUM-HØY  
**Hvorfor kritisk:** Ekstern avhengighet. Kan vi faktisk koble til og synkronisere daglig?

### POC Leveranse (1 dag)

**Mål:** Bevise at vi kan koble til Jeeves og synkronisere artikkeldata.

**Teknisk implementering:**

- Minimal script med `odbc` eller `node-odbc` (installer med `bun add odbc`)
- Koble til Jeeves test-environment
- Hent liste over levende artikler
- Identifiser artikler med manglende data
- Skriv resultat til lokal SQLite for validering

### Suksesskriterier

- [ ] Vellykket ODBC-tilkobling til Jeeves
- [ ] Kan hente og parse artikkeldata
- [ ] Identifiserer manglende felt korrekt
- [ ] Synkronisering tar < 5 minutter for 10,000 artikler

### Fallback hvis mislykkes

Manuell Excel-eksport fra Jeeves + FTP/SFTP upload til system

### Produksjonskrav (når integrert)

- Daglig synkronisering av levende artikler
- Oppdaterer intern MySQL-database
- Identifiserer artikler som mangler komplette data
- Cross-reference mot flerlandsregister (FI, DK, SE, NO)

---

## 🐵 APE 3: Automatisk e-postprosessering

**Risiko:** HØY  
**Hvorfor kritisk:** Kan vi lese innboks, identifisere riktig svar, ekstrahere vedlegg, og koble til produkter?

### POC Leveranse (2 dager)

**Mål:** Bevise at vi kan lese innboks, identifisere leverandørsvar, og ekstrahere vedlegg.

**Teknisk implementering:**

- Minimal script med `imap` eller `mailparser`
- Koble til test-innboks (Gmail/Office 365)
- Filtrer e-poster basert på emne/avsender
- Ekstraher vedlegg (Excel, PDF, JPG)
- Koble vedlegg til riktig produktregistrering (via GTIN i emne/body)

### Suksesskriterier

- [ ] Kan lese innboks og identifisere relevante e-poster (≥95% nøyaktighet)
- [ ] Ekstrahere alle vedlegg uten korrupsjon
- [ ] Koble vedlegg til riktig produkt (≥90% nøyaktighet)
- [ ] Håndterer edge cases (manglende vedlegg, feil format, spam)

### Fallback hvis mislykkes

Manuell nedlasting av vedlegg fra CM + drag-and-drop upload

### Produksjonskrav (når integrert)

**Automatisk utsending til leverandør:**

- Systemet sender automatisk e-post ved manglende data
- E-posten inneholder:
  - Forhåndsutfylt produktregistreringsskjema (Excel)
  - Instruksjoner for utfylling
  - Liste over manglende informasjon
  - Krav til vedlegg (bilder, DoC, datablad)

**Automatisk tilbakemelding ved avvik:**

- Detaljert e-post med spesifikke feilmeldinger
- Liste over manglende obligatoriske felt
- Produktbilde-valideringsfeil
- DoC-valideringsfeil

**Ved godkjent registrering:**

- E-post til Category Manager med oppsummering
- Oversikt over mottatte data og validerte vedlegg
- CM må manuelt godkjenne før database-oppdatering

---

## 🐵 APE 4: Excel-validering

**Risiko:** LAV risiko, men **KRITISK**  
**Hvorfor kritisk:** Nulltoleranse for valideringsfeil. Må oppnå 100% korrekt fangst av alle obligatoriske felt.

### POC Leveranse (2 dager)

**Mål:** Bevise at vi kan lese og validere ALLE 48 obligatoriske felt med 100% nøyaktighet.

**Teknisk implementering:**

- Script som parser fast Excel-struktur (60 kolonner A-BH)
- Leser rad 3 for å identifisere obligatoriske felt (markert med `*`)
- Leser rad 5 for headers
- Validerer alle 48 obligatoriske felt i hver dataraden (fra rad 6)

**Test-mot 20+ eksempel-filer med:**

- Alle felt korrekt utfylt (happy path)
- Manglende obligatoriske felt (test hvert felt individuelt)
- Ugyldige verdier: `"NA"`, `"XXX"`, `"TBD"`, `"N/A"`, tomme celler, whitespace
- Edge cases: spesialtegn, feil datatyper, formatering

**Genererer detaljert feilrapport per produkt med:**

- Radnummer
- Kolonnenavn
- Hva som mangler/er feil
- Forventet format

### Suksesskriterier

- [ ] **100% nøyaktighet** på å identifisere manglende obligatoriske felt
- [ ] **0% falske positiver** (korrekte data må ALDRI avvises)
- [ ] **0% falske negativer** (manglende data må ALLTID fanges opp)
- [ ] Korrekt line-by-line rapportering av ALLE feil
- [ ] Håndterer alle 48 obligatoriske felt korrekt
- [ ] Parser korrekt selv med Excel-formatering, merged cells, etc.

### ⚠️ KRITISK: NULLTOLERANSE FOR VALIDERINGSFEIL

Dette er ikke negosierbart. Ved enhver feil i valideringen må POC-en itereres til 100% nøyaktighet er oppnådd.

En feil her = brudd på MDR-compliance = inakseptabelt.

**Test-coverage må inkludere:**

- Alle 48 obligatoriske felt individuelt
- Kombinasjoner av manglende felt
- Alle typer ugyldige verdier
- Edge cases fra virkelige leverandør-filer

**Hvis 100% nøyaktighet ikke kan oppnås, må vi vurdere:**

1. Manuell review av alle valideringer
2. Dobbel-validering (automatisk + manuell)
3. Redesign av valideringslogikk

### Valideringsregler (komplett)

**Obligatoriske felter:**

- Alle felter merket med rød \* må være utfylt
- Ingen celler kan inneholde ugyldige verdier:
  - "NA", "XXX", "TBD", "N/A"
  - Tomme celler
  - Plassholder-tekst

**GTIN-validering:**

- Automatisk validering mot GS1 mod-10 kontrollsiffer
- Støtte for: GTIN-8, GTIN-12, GTIN-13, GTIN-14
- Sanity-check mot flerlandsregister (FI, DK, SE, NO)

**Spesifikasjon og beskrivelse:**

- Kolonne B (Spesifikasjon): Må inneholde måleenhet
  - Godkjente enheter: liter, ml, cl, cm, mm, kg, g, stk, m², m³
- Kolonne C (Beskrivelse): Må være relevant og beskrivende
- Norsk oversettelse: Maksimalt 30 tegn

**Se `validation.md` for komplett oversikt.**

---

## 🐵 APE 5: Bildevalidering

**Risiko:** LAV  
**Hvorfor kritisk:** Kan vi måle "≥80% hvit bakgrunn" presist nok?

### POC Leveranse (1 dag)

**Mål:** Bevise at bildevaliderings-algoritmene fungerer.

**Teknisk implementering:**

- Script som sjekker bilders dimensjoner og hvit bakgrunn
- Test mot 10+ eksempel-bilder fra leverandører

### Suksesskriterier

- [ ] Dimensjons-validering fungerer (min 1000×1000, kvadratisk)
- [ ] Hvit-bakgrunn-sjekk fungerer (≥90% nøyaktighet på ≥80% hvit bakgrunn)
- [ ] JPEG-format deteksjon fungerer

### Produksjonskrav (når integrert)

**Tekniske krav (automatisk validering):**

- Minimum dimensjoner: 1000×1000 px
- Optimalt: 2400×2400 px
- SKAL være kvadratisk (høyde = bredde, maks 1px differanse)
- Hvit bakgrunn (≥80% av kant-pixler må være hvite: RGB > 240)
- Format: JPEG

**Implementering:**

- Frontend: Canvas API for rask førstesjekk
- Backend: Sharp.js for serverside validering

---

## GO/NO-GO Evaluering

Etter fase 0 evaluerer vi:

1. **Hvis alle POC-er lykkes (≥85% suksessrate, Excel 100%):**

   - Fortsett til fase 1-5
   - Vi vet at "apene kan stå på pidestallen"

2. **Hvis 1-2 POC-er mislykkes delvis:**

   - Revurder scope
   - Implementer fallback-løsninger
   - Øk manuell innsats fra CM

3. **Hvis ≥3 POC-er mislykkes:**
   - STOPP prosjektet
   - Redesign løsningen fundamentalt
   - Vurder kjøp av ferdig system

---

## FASE 1: Integrer "apene" i produksjonssystem

Etter at alle apene er bevist fungerer:

- Git repo + basis Node.js/Express prosjekt
- SQLite database med tabeller: `products`, `attachments`, `validations`, `email_log`
- Integrer alle POC-scripts som API-endepunkter:
  - `/api/validate/doc` - DoC-validering
  - `/api/validate/excel` - Excel-validering
  - `/api/validate/images` - Bildevalidering
  - `/api/sync/jeeves` - ODBC-synk (cron job)
- E-postprosessering som bakgrunnsjobb (polling)
- S3-opplasting av vedlegg (Backblaze B2)
- Basis logging og feilhåndtering
