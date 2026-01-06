# Tech Stack Documentation References

**⚠️ HENT ALLTID SISTE DOKUMENTASJON FRA CONTEXT7 MCP**

Dette prosjektet bruker flere teknologier. Bruk Context7 MCP for å hente oppdatert dokumentasjon når du trenger det.

---

## Frontend Stack

**⚠️ VIKTIG:** Frontend framework velges i FASE 0 POC-test. Test begge React og Vue 3 og velg basert på LLM-generering kvalitet.

**Se `frontend-evaluation.md` for detaljert vurdering.**

---

### React (Alternativ 1 - Test i FASE 0)

**Context7 Library ID:** `/reactjs/react` (sjekk eksakt ID i Context7)  
**Trust Score:** Høy  
**Code Snippets:** Mange

**Nøkkelbiblioteker:**

- **react-pdf** - PDF-visning (godt dokumentert)
- **react-dropzone** - File upload med drag & drop
- **React Hook Form** - Form validering
- **Zod** - Schema validering (delt med backend)

**Dokumentasjon:**

- Offisiell: https://react.dev/
- Context7: Hent via MCP (sjekk eksakt library ID)

**Bruk i dette prosjektet (hvis valgt):**

- React + TypeScript + Vite
- React Hooks (useState, useEffect, etc.)
- React Hook Form + Zod for form validering

**Kritiske komponenter:**

- `react-pdf` - PDF-visning
- `react-dropzone` - File upload
- Canvas API - Bildevalidering (frontend)

**Fordeler for LLM-utvikling:**

- Mest training data i LLM-er
- Best dokumentasjon i Context7
- Modne biblioteker med god dokumentasjon

---

### Vue 3 (Alternativ 2 - Test i FASE 0)

**Context7 Library ID:** `/vuejs/docs`  
**Version:** Vue 3 (latest)  
**Trust Score:** 9.7  
**Code Snippets:** 1100

**Nøkkelbiblioteker:**

- **Vue 3 Core:** `/vuejs/core` (Trust Score: 9.7)
- **VueUse:** `/vueuse/vueuse` (Trust Score: 8.8) - Komposables og utilities
- **VeeValidate:** Bruk sammen med Zod for form validering
- **@tato30/vue-pdf** - PDF-visning (må verifiseres)

**Dokumentasjon:**

- Offisiell: https://vuejs.org/
- Context7: Hent via MCP med library ID `/vuejs/docs`

**Bruk i dette prosjektet (hvis valgt):**

- Vue 3 + TypeScript + Vite
- Composition API med `<script setup>`
- Pinia for state management (kun hvis nødvendig, ellers lokal state)
- VeeValidate + Zod for form validering

**Kritiske komponenter:**

- `@tato30/vue-pdf` - PDF-visning (må verifiseres i POC)
- Canvas API - Bildevalidering (frontend)

**Fordeler for LLM-utvikling:**

- Enklere syntax (mindre boilerplate)
- Moderne og godt støttet i LLM-er
- VeeValidate kan være mer intuitivt enn React Hook Form

---

### Tailwind CSS v4

**Context7 Library ID:** `/tailwindlabs/tailwindcss.com`  
**Trust Score:** 10  
**Code Snippets:** 1769

**⚠️ VIKTIG:** Se `tailwind.md` for Tailwind CSS v4 spesifikke regler.

**Dokumentasjon:**

- Offisiell: https://tailwindcss.com/docs
- v4 Blog: https://tailwindcss.com/blog/tailwindcss-v4
- Context7: Hent via MCP med library ID `/tailwindlabs/tailwindcss.com`

**Bruk i dette prosjektet:**

- Tailwind CSS v4 (uten Shadcn i MVP)
- CSS-first configuration med `@theme`
- Bruk `@import "tailwindcss";` i stedet for `@tailwind` directives

---

### Vite

**Build tool for Vue 3**

**Dokumentasjon:**

- Offisiell: https://vitejs.dev/
- Tailwind Vite plugin: `@tailwindcss/vite` (førstevalg for Vite-prosjekter)

**Bruk i dette prosjektet:**

- Vue 3 + Vite + TypeScript
- Vite plugin for Tailwind CSS v4

---

### VeeValidate + Zod

**Form validering**

**Zod:**

- **Context7 Library ID:** `/colinhacks/zod`
- **Trust Score:** 9.6
- **Code Snippets:** 576
- **Versions:** v3.24.2, v4.0.1

**Dokumentasjon:**

- Zod: https://zod.dev/
- VeeValidate: https://vee-validate.logaretm.com/
- Context7: Hent via MCP med library ID `/colinhacks/zod`

**Bruk i dette prosjektet:**

- Zod schemas for validering (frontend og backend)
- VeeValidate for form integrasjon i Vue
- Samme Zod schemas brukes både frontend og backend

---

## Backend Stack

### Node.js + Express

**Express:**

- **Context7 Library ID:** `/expressjs/express`
- **Trust Score:** 9
- **Code Snippets:** 668
- **Versions:** v5.1.0, 4_21_2

**Dokumentasjon:**

- Express: https://expressjs.com/
- Context7: Hent via MCP med library ID `/expressjs/express`

**Bruk i dette prosjektet:**

- Node 20 + Express (TypeScript)
- Express middleware for routing, parsing, CORS
- TypeScript for type safety

---

### Zod (Backend)

**Validering på backend**

**Se Frontend Stack > Zod for Context7 referanse**

**Bruk i dette prosjektet:**

- Zod schemas for API request/response validering
- Validering av Excel-data, PDF-data, bildedata
- Delte schemas mellom frontend og backend

---

### Excel Parsing

**xlsx library**

**Dokumentasjon:**

- https://github.com/SheetJS/sheetjs
- npm: `xlsx`

**Bruk i dette prosjektet:**

- Parse Excel-filer (60 kolonner A-BH)
- Les obligatoriske felt fra rad 3
- Valider alle 48 obligatoriske felt per datarad

---

### PDF Parsing

**pdf-parse**

**Dokumentasjon:**

- https://github.com/mozilla/pdf.js
- npm: `pdf-parse`

**Bruk i dette prosjektet:**

- Ekstraher tekst fra DoC PDF-er
- Finn GTIN, produsentnummer, gyldighetsperiode
- Regex matching for strukturert data

---

### Bildeprosessering

**Sharp.js**

**Dokumentasjon:**

- https://sharp.pixelplumbing.com/
- npm: `sharp`

**Bruk i dette prosjektet:**

- Serverside bildevalidering
- Sjekk dimensjoner (min 1000×1000, kvadratisk)
- Måle hvit bakgrunn (≥80% av kant-pixler)
- Format-deteksjon (JPEG)

---

### E-post

**Nodemailer**

**Dokumentasjon:**

- https://nodemailer.com/
- npm: `nodemailer`

**Bruk i dette prosjektet:**

- Send automatiske e-poster til leverandører
- E-postmaler med dynamiske felt
- SMTP-integrasjon

**IMAP/Mail Processing:**

- npm: `imap` eller `mailparser`
- Les innboks for automatisk prosessering
- Ekstraher vedlegg fra e-poster

---

### ODBC Integration

**node-odbc**

**Dokumentasjon:**

- https://github.com/node-odbc/node-odbc
- npm: `odbc` eller `node-odbc`

**Bruk i dette prosjektet:**

- Koble til Jeeves database
- Synkroniser artikkeldata daglig
- Identifiser manglende produktdata

---

## Database

### SQLite (MVP)

**Dokumentasjon:**

- https://www.sqlite.org/docs.html
- npm: `better-sqlite3` eller `sqlite3`

**Bruk i dette prosjektet:**

- MVP: SQLite (enkel, ingen ekstra kostnad)
- Lokal database for utvikling og testing

---

### MySQL 8 (Produksjon)

**Dokumentasjon:**

- https://dev.mysql.com/doc/
- npm: `mysql2` eller `mysql`

**Bruk i dette prosjektet:**

- Produksjon: MySQL 8 (PlanetScale/Railway)
- Migrering fra SQLite i FASE 4

---

## Storage

### Backblaze B2

**Dokumentasjon:**

- https://www.backblaze.com/b2/docs/
- npm: `backblaze-b2` eller `@aws-sdk/client-s3` (S3-compatible API)

**Bruk i dette prosjektet:**

- Lagring av vedlegg (bilder, PDF, Excel)
- Laveste kostnad ($0-5/måned for første 10GB)
- Alternativ: Lokal disk i MVP, S3 senere

---

## Hosting

### Railway / Render

**PaaS for deployment**

**Dokumentasjon:**

- Railway: https://docs.railway.app/
- Render: https://render.com/docs

**Bruk i dette prosjektet:**

- Enkleste deploy
- TLS håndteres automatisk
- Miljøvariabler via platform

---

## CI/CD

### GitHub Actions

**Dokumentasjon:**

- https://docs.github.com/en/actions
- Workflow eksempel i `project.md`

**Bruk i dette prosjektet:**

- Automatisk build og test
- Deploy til Railway/Render
- pnpm for package management

---

## Testing

### Vitest

**Dokumentasjon:**

- https://vitest.dev/
- npm: `vitest`

**Bruk i dette prosjektet:**

- Unit-testing av validatorer
- Fokus på kritiske validatorer (ikke 80% coverage som mål)

---

### Supertest

**Dokumentasjon:**

- https://github.com/visionmedia/supertest
- npm: `supertest`

**Bruk i dette prosjektet:**

- Integrasjonstesting av API-endepunkter
- Test Excel-validering, DoC-parsing

---

### Playwright

**Dokumentasjon:**

- https://playwright.dev/
- Install: `bun add -d @playwright/test`

**Bruk i dette prosjektet:**

- E2E testing (kun kritiske flows)
- Komplett opplastingsflyt
- Validering med feilmeldinger

---

## Security

### Bcrypt

**Password hashing**

**Dokumentasjon:**

- https://github.com/kelektiv/node.bcrypt.js
- Install: `bun add bcrypt`

**Bruk i dette prosjektet:**

- Password hashing for autentisering
- JWT tokens (60 min)

---

## Hvordan bruke Context7 MCP

**Eksempel på bruk:**

```typescript
// Før du begynner å kode med Vue 3:
// Hent dokumentasjon fra Context7 MCP:
// Library ID: /vuejs/docs
// Topic: "Composition API" eller "script setup"

// Før du begynner med Tailwind CSS v4:
// Hent dokumentasjon fra Context7 MCP:
// Library ID: /tailwindlabs/tailwindcss.com
// Topic: "configuration" eller "utilities"

// Før du begynner med Zod:
// Hent dokumentasjon fra Context7 MCP:
// Library ID: /colinhacks/zod
// Topic: "schemas" eller "validation"
```

**⚠️ ALLTID HENT SISTE DOKUMENTASJON FRA CONTEXT7 MCP**

Dette sikrer at du bruker riktige patterns og best practices for hver teknologi.

---

## Package Manager: Bun

**⚠️ KRITISK:** Dette prosjektet bruker **Bun** som package manager.

**Alle kommandoer skal bruke `bun` i stedet for `npm` eller `pnpm`.**

**Se `bun.md` for detaljerte instruksjoner.**

---

## NPM Packages Overview

**⚠️ Frontend packages avhenger av framework-valg i FASE 0**

**Installere packages:**

- `bun add package-name` (i stedet for `npm install`)
- `bun add -d package-name` (for dev dependencies)

**Frontend (React alternativ):**

- `react@^18` - React framework
- `@types/react@^18` - React types
- `vite@^5` - Build tool
- `@tailwindcss/vite` - Tailwind CSS v4 Vite plugin
- `tailwindcss@^4` - Tailwind CSS v4
- `react-pdf` - PDF viewer
- `react-dropzone` - File upload
- `react-hook-form` - Form validation
- `zod@^3` - Schema validation (delt med backend)

**Frontend (Vue 3 alternativ):**

- `vue@^3` - Vue 3 framework
- `vite@^5` - Build tool
- `@tailwindcss/vite` - Tailwind CSS v4 Vite plugin
- `tailwindcss@^4` - Tailwind CSS v4
- `pinia@^2` - State management (optional)
- `vee-validate@^4` - Form validation
- `zod@^3` - Schema validation (delt med backend)
- `@tato30/vue-pdf` - PDF viewer (må verifiseres i POC)

**Backend:**

- `express@^4` - Web framework
- `zod@^3` - Schema validation
- `xlsx` - Excel parsing
- `pdf-parse` - PDF parsing
- `sharp` - Bildeprosessering
- `nodemailer` - E-post
- `odbc` eller `node-odbc` - ODBC integration
- `better-sqlite3` - SQLite (MVP)
- `mysql2` - MySQL (produksjon)
- `bcrypt` - Password hashing
- `jsonwebtoken` - JWT tokens

**Testing:**

- `vitest` - Unit testing
- `supertest` - Integration testing
- `@playwright/test` - E2E testing

**Dev Tools:**

- `typescript` - TypeScript
- `@types/node` - Node.js types
- `@types/express` - Express types
