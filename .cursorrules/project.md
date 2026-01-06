# Produktregistreringssystem - Project Rules

**Source:** `registreringsmvp.md`  
**Version:** 2.0  
**Principle:** Monkeys and Pedestals

## ⚠️ CRITICAL: Development Order

**VI FØLGER "MONKEYS AND PEDESTALS"-PRINSIPPET:**

Bygg de mest risikofylte, usikre delene først som POC før vi investerer i infrastruktur og UI.

### 🐵 APENE (High-Risk, Unknown Success) - BYGG FØRST

**GO/NO-GO beslutning etter fase 0. Hvis apene ikke kan trenes, må vi revurdere hele prosjektet.**

| Ape                               | Risiko                      | Hvorfor kritisk?                                                                                      |
| --------------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------- |
| **DoC PDF-parsing**               | HØY                         | PDF-er fra leverandører varierer. Må klare å hente GTIN, produsentnummer og gyldighetsdato pålitelig. |
| **ODBC mot Jeeves**               | MEDIUM-HØY                  | Ekstern avhengighet. Må verifisere at daglig synk fungerer og er rask nok.                            |
| **Automatisk e-postprosessering** | HØY                         | Må lese innboks, koble riktige vedlegg til riktig produkt. Kritisk for flyten.                        |
| **Excel-validering**              | LAV risiko, men **KRITISK** | Nulltoleranse for feil. Må oppnå 100% korrekt fangst av alle obligatoriske felt.                      |
| **Bildevalidering**               | LAV                         | Må måle dimensjoner og hvit bakgrunn med tilstrekkelig treffsikherhet.                                |

**Se `apes.md` for detaljerte krav til hver ape.**

### 🏛️ PIDESTALLENE (Low-Risk, Known Solutions) - BYGG ETTER APENE

**Disse kan bygges etter at apene er bevist fungerer slik som tiltenkt:**

- UI/UX design og styling
- Dashboards og visualisering
- Auth-system (JWT + bcrypt)
- CI/CD pipeline
- Database-schema

**Se `pedestals.md` for detaljer.**

---

## Development Phases

### FASE 0: POC - "Tren apene" (1 uke)

**⚠️ ADVARSEL: GO/NO-GO beslutning etter denne fasen!**

Hvis apene ikke kan trenes, må vi revurdere hele prosjektet eller finne alternative løsninger.

**⚠️ VIKTIG: Frontend Framework Valg**

**Test begge React og Vue 3 i POC-fasen:**

- LLM-utvikling krever testing av hvilket framework som genererer best kode
- Test PDF-viewer med begge: `react-pdf` (React) og `@tato30/vue-pdf` (Vue 3)
- Test form validering med begge: React Hook Form + Zod vs VeeValidate + Zod
- Velg framework basert på LLM-generering kvalitet

**Se `frontend-evaluation.md` for detaljert vurdering.**

**Suksesskriterier:**

- DoC PDF-parsing: ≥85% nøyaktighet
- Excel-validering: **100% nøyaktighet** (nulltoleranse)
- E-postprosessering: ≥95% nøyaktighet på identifisering
- ODBC-integrasjon: Vellykket tilkobling og synk < 5 min for 10k artikler
- Bildevalidering: ≥90% nøyaktighet på hvit bakgrunn
- **Frontend framework valgt:** Basert på LLM-generering kvalitet i POC-tester

**GO/NO-GO evaluering:**

1. **Hvis alle POC-er lykkes:** Fortsett til fase 1-5
2. **Hvis 1-2 POC-er mislykkes delvis:** Revurder scope, implementer fallback
3. **Hvis ≥3 POC-er mislykkes:** STOPP prosjektet, redesign løsningen

### FASE 1: Integrer "apene" i produksjonssystem (1 uke)

- Git repo + basis Node.js/Express prosjekt
- SQLite database med tabeller
- Integrer alle POC-scripts som API-endepunkter
- E-postprosessering som bakgrunnsjobb
- S3-opplasting av vedlegg

### FASE 2: Minimal UI for CM (1 uke)

**⚠️ IKKE START FØR APENE ER BEVIST FUNGERER**

**Frontend framework:** Velg basert på POC-testene i FASE 0

- **React alternativ:** React + TypeScript + Vite, react-pdf, react-dropzone, React Hook Form + Zod
- **Vue 3 alternativ:** Vue 3 + TypeScript + Vite, @tato30/vue-pdf, VeeValidate + Zod

- Enkel innlogging (hardkodet passord, ingen JWT ennå)
- Inntak-side med drag & drop
- PDF-viewer for DoC

### FASE 3-5: Automatisering, Auth, Testing, Hardening

Se `registreringsmvp.md` seksjon 10 for detaljer.

---

## Nulltoleranse-prinsipp

- **Eksport av produktdata blokkeres ved ett eneste avvik**
- **100% korrekte produktdata er obligatorisk for MDR-compliance**
- Excel er "source of truth" og ODBC-koblet til interne regneark
- **Ingen automatisk oppdatering av database** - manuell godkjenning kreves

---

## Package Manager

**⚠️ KRITISK:** Dette prosjektet bruker **Bun** som package manager.

**Alle kommandoer skal bruke `bun` i stedet for `npm` eller `pnpm`:**

- `bun install` (i stedet for `npm install`)
- `bun add` (i stedet for `npm install`)
- `bun run` (i stedet for `npm run`)
- `bun x` (i stedet for `npx`)

**Se `bun.md` for detaljerte instruksjoner.**

---

**Frontend (valg i FASE 0):**

- **React alternativ:** React + TypeScript + Vite, react-pdf, react-dropzone, React Hook Form + Zod
- **Vue 3 alternativ:** Vue 3 + TypeScript + Vite, @tato30/vue-pdf, VeeValidate + Zod, Pinia (kun hvis nødvendig)
- Tailwind CSS v4 (uten Shadcn i MVP)
- Canvas API for bildevalidering

**Se `frontend-evaluation.md` for detaljert vurdering av React vs Vue 3 for LLM-utvikling.**

**Backend:**

- Node 20 + Express (TypeScript)
- Zod schemas
- xlsx (Excel parsing)
- Sharp (bildeprosessering)
- pdf-parse (PDF parsing)
- Nodemailer (e-post)
- node-odbc (Jeeves-synk)

**Database:**

- MVP: SQLite
- Produksjon senere: MySQL 8

**Lagring:**

- Backblaze B2 (laveste kostnad)
- Alternativ: Lokal disk i MVP, S3 senere

**Hosting:**

- Railway eller Render (PaaS)
- GitHub Actions (CI/CD)

**Se `tech-stack.md` for dokumentasjonsreferanser.**

---

## Valideringsregler

**Se `validation.md` for komplett oversikt over alle valideringsregler.**

**Kritiske punkter:**

- GTIN: Mod-10 sjekk, støtte for GTIN-8/12/13/14
- Obligatoriske felter: Alle felter merket med rød \* må være utfylt
- Ugyldige verdier: "NA", "XXX", "TBD", "N/A", tomme celler
- Spesifikasjon: Må inneholde måleenhet (liter, ml, cm, mm, kg, g, stk, m², m³)
- Produktbilde: Min 1000×1000 px, kvadratisk, ≥80% hvit bakgrunn, JPEG
- DoC: PDF vedlagt hvis avkrysset, GTIN og produsentnr må finnes i PDF

---

## API Endepunkter

### Inntak og validering

- `POST /api/intake/validate` - Multipart upload + validering
- `POST /api/validate/doc` - Spesifikk DoC-validering
- `POST /api/validate/excel` - Excel-validering
- `POST /api/validate/images` - Bulk bildevalidering

### E-post

- `POST /api/email/send` - Send mal til leverandør
- `GET /api/email/templates` - Hent tilgjengelige maler

### ODBC-synkronisering

- `POST /api/sync/jeeves` - Manuell triggering av Jeeves-synk
- `POST /api/sync/multiland` - Manuell triggering av flerlandssynk
- `GET /api/sync/status` - Status på siste synkronisering

### Eksport

- `POST /api/export/excel` - Eksporter godkjente til Excel/ODBC

### Autentisering (FASE 4)

- `POST /api/auth/register` - Registrer bruker
- `POST /api/auth/login` - Logg inn (JWT)
- `POST /api/auth/refresh` - Forny token

---

## Database Schema

Se `registreringsmvp.md` seksjon 4 for komplett schema.

**Hovedtabeller:**

- `products` - Produktdata
- `attachments` - Vedlegg (bilder, PDF, Excel)
- `validations` - Valideringsresultater
- `email_log` - E-posthistorikk
- `odbc_sync_log` - Synkroniseringslogg

---

## Testing Prioritering

**Fokus på kritiske validatorer (ikke 80% coverage som mål):**

1. **Unit-testing (Vitest):**

   - GTIN mod-10 algoritme
   - Enhet-deteksjon i spesifikasjon
   - Excel-parsing edge cases

2. **Integrasjonstesting (Supertest):**

   - Excel-validering med test-filer
   - DoC PDF-parsing
   - API-endepunkter

3. **E2E testing (Playwright, fase 4):**
   - Komplett opplastingsflyt (happy path)
   - Validering med feilmeldinger

---

## Compliance

### MDR-compliance

- Nulltoleranse: Eksport blokkeres ved avvik
- Full sporbarhet i `validations`-tabell
- E-postlogg med tidsstempler

### GDPR

- Dataminimering: Kun nødvendige felt
- Ingen pasientdata eller sensitive personopplysninger
- E-postlogg slettes etter 12 måneder
- Vedlegg slettes ved avslag eller etter godkjenning (konfigurerbar periode)

---

## References

- **Full PRD:** `registreringsmvp.md`
- **Ape Requirements:** `apes.md`
- **Pedestal Requirements:** `pedestals.md`
- **Validation Rules:** `validation.md`
- **Tech Stack Docs:** `tech-stack.md`
