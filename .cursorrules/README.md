# Cursor Rules - Produktregistreringssystem

Denne mappen inneholder strukturerte regler for utvikling av produktregistreringssystemet.

## Oversikt over regelfiler

### 📋 `project.md`

**Hovedregel-fil** - Start her!

Inneholder:

- Monkeys and Pedestals-prinsippet (utviklingsrekkefølge)
- Oversikt over alle faser
- Nulltoleranse-prinsipp
- Tech stack oversikt
- API-endepunkter
- Database schema

**Når bruke:** Alltid les denne først for å forstå prosjektstrukturen.

---

### 🐵 `apes.md`

**Høyrisiko-komponenter** - BYGG FØRST

Inneholder:

- Detaljerte krav til hver "ape" (høyrisiko-komponent)
- POC-leveranse og suksesskriterier
- Tekniske implementeringsdetaljer
- Fallback-strategier

**Aper:**

1. DoC PDF-parsing
2. ODBC-integrasjon (Jeeves)
3. Automatisk e-postprosessering
4. Excel-validering (100% nøyaktighet krav)
5. Bildevalidering

**Når bruke:** Når du arbeider med POC-fase eller integrerer høyrisiko-komponenter.

---

### 🏛️ `pedestals.md`

**Lavrisiko-komponenter** - BYGG ETTER APENE

Inneholder:

- UI/UX design og styling
- Dashboards og visualisering
- Auth-system (JWT + bcrypt)
- CI/CD pipeline
- Database-schema
- Testing og kvalitetssikring

**Når bruke:** Når apene er bevist fungerer og du skal bygge infrastruktur/UI.

---

### ✅ `validation.md`

**Valideringsregler** - Komplett oversikt

Inneholder:

- Alle 48 obligatoriske Excel-felter
- GTIN-validering (mod-10)
- Produktbilde-validering
- DoC-validering
- Spesifikasjon og beskrivelse
- Nulltoleranse-prinsipp

**Når bruke:** Når du implementerer eller tester valideringslogikk.

---

### 🔧 `tech-stack.md`

**Teknisk dokumentasjon** - Context7 referanser

Inneholder:

- Context7 Library IDs for alle teknologier
- Dokumentasjonsreferanser
- NPM packages oversikt
- Hvordan bruke Context7 MCP

**Når bruke:** Når du trenger oppdatert dokumentasjon for en spesifikk teknologi.

---

### 📊 `frontend-evaluation.md`

**Frontend framework vurdering** - React vs Vue 3 (LLM-fokus)

Inneholder:

- POC-plan for valg av frontend-framework
- Sammenligning av React og Vue 3 for LLM-utvikling
- Kritisk PDF-viewer-evaluering

**Når bruke:** Under FASE 0 POC-testing av frontend-framework.

---

### 🧹 `clean-code.md`

**Clean code guidelines** - Konsistent og lesbar kode

Inneholder:

- Konstanter over magic numbers
- Meningsfulle navn
- Smart bruk av kommentarer
- Single responsibility og DRY
- Testing og versjonskontroll

**Når bruke:** Når du skriver eller reviewer kode.

---

### 🔀 `gitflow.md`

**Gitflow workflow** - Branching, versjonering og PR-regler

Inneholder:

- Hoved- og støttebrancher (main, develop, feature, release, hotfix)
- Navnekonvensjoner og merge-krav
- Commit-melding format
- Release- og hotfix-prosesser

**Når bruke:** Hver gang du oppretter brancher, commits eller håndterer PR-er.

---

### 📦 `bun.md`

**Package Manager: Bun** - Kritiske regler

Inneholder:

- Obligatorisk bruk av `bun`-kommandoer
- Installasjon och script-kjøring
- Tips for Bun-integrasjon

**Når bruke:** Alltid når du kjører kommandoer eller legger til pakker.

---

### 🎨 `tailwind.md`

**Tailwind CSS v4 regler** - V4-spesifikk bruk

Inneholder:

- Hvordan aktivere Tailwind v4
- CSS-first konfigurasjon med `@theme`
- Nye utilities og deprecations
- Migrasjonsguide fra v3

**Når bruke:** Når du jobber med styling og Tailwind.

---

## Utviklingsrekkefølge (Monkeys and Pedestals)

### ⚠️ KRITISK: Følg denne rekkefølgen!

1. **FASE 0: POC - "Tren apene"** (1 uke)

   - Se `apes.md` for detaljer
   - **⚠️ VIKTIG:** Test begge React og Vue 3 i POC-fasen
   - Velg frontend framework basert på LLM-generering kvalitet
   - GO/NO-GO beslutning etter denne fasen

2. **FASE 1: Integrer apene** (1 uke)

   - Se `project.md` > FASE 1
   - API-endepunkter for alle apene

3. **FASE 2: Minimal UI** (1 uke)

   - Se `pedestals.md` > UI/UX
   - **IKKE START FØR APENE ER BEVIST FUNGERER**

4. **FASE 3-5: Automatisering, Auth, Testing**

   - Se `project.md` > Development Phases
   - Se `pedestals.md` for detaljer

---

## Hvordan bruke Context7 MCP

**⚠️ ALLTID HENT SISTE DOKUMENTASJON FRA CONTEXT7 MCP**

Se `tech-stack.md` for Library IDs og instruksjoner.

**Eksempel:**

- Før du koder med Vue 3: Hent docs fra `/vuejs/docs`
- Før du bruker Tailwind v4: Hent docs fra `/tailwindlabs/tailwindcss.com`
- Før du validerer med Zod: Hent docs fra `/colinhacks/zod`

---

## Nulltoleranse-prinsipp

**⚠️ KRITISK:**

- Eksport av produktdata blokkeres ved ett eneste avvik
- 100% korrekte produktdata er obligatorisk for MDR-compliance
- Excel-validering krever **100% nøyaktighet** (0% falske positiver/negativer)

Se `validation.md` for detaljer.

---

## Kvalitetssikring

**Fokus på kritiske validatorer (ikke 80% coverage som mål):**

1. GTIN mod-10 algoritme
2. Enhet-deteksjon i spesifikasjon
3. Excel-parsing edge cases
4. DoC PDF-parsing
5. Bildevalidering

Se `project.md` > Testing Prioritering for detaljer.

---

## Referanser

- **Full PRD:** `../Produktregistrering/registreringsmvp.md`
- **Project rules:** `project.md`
- **Ape requirements:** `apes.md`
- **Pedestal requirements:** `pedestals.md`
- **Validation rules:** `validation.md`
- **Tech stack docs:** `tech-stack.md`
- **Frontend evaluation:** `frontend-evaluation.md`
- **Bun package manager:** `bun.md`
- **Clean code guidelines:** `clean-code.md`
- **Tailwind rules:** `tailwind.md`

---

## Quick Reference

**Start utvikling:**

1. Les `project.md` for oversikt
2. Les `apes.md` for ape-krav
3. Start med POC-fase (FASE 0)

**Når du trenger dokumentasjon:**

1. Se `tech-stack.md` for Context7 Library IDs
2. Hent dokumentasjon via Context7 MCP
3. Bruk oppdatert dokumentasjon, ikke anta

**Package Manager:**

- **⚠️ KRITISK:** Bruk `bun` i stedet for `npm` eller `pnpm`
- Se `bun.md` for detaljerte instruksjoner
- Alle kommandoer skal bruke `bun` (bun install, bun add, bun run, etc.)

**Når du validerer:**

1. Se `validation.md` for alle regler
2. Husk nulltoleranse-prinsippet
3. Test mot 20+ eksempel-filer

**Når apene fungerer:**

1. Se `pedestals.md` for infrastruktur
2. Bygg minimal UI først
3. Legg til auth, CI/CD, testing etter hvert

---

**Versjon:** 2.0  
**Sist oppdatert:** 2025-01-XX  
**OneMed Norge**
