# Produktregistreringssystem

Automatisert produktregistreringssystem med nulltoleranse-validering for OneMed Norge. Sikrer 100% korrekte masterdata gjennom AI-drevet PDF-parsing, Excel-validering og automatisert e-postbehandling.

## 📋 Prosjektoversikt

Dette prosjektet følger "Monkeys and Pedestals"-prinsippet: Bygg de mest risikofylte, usikre delene først som POC før vi investerer i infrastruktur og UI.

## 🚀 Kom i gang

### Forutsetninger

- **Bun** (package manager) - Installer: `curl -fsSL https://bun.sh/install | bash`
- **Node.js 20+** (runtime)
- **Git** med SSH key konfigurert

### Setup

```bash
# Installer dependencies
bun install

# Se dokumentasjon for videre instruksjoner
cat docs/README.md
```

## 📁 Prosjektstruktur

```
produktregistreringssystem/
├── .cursorrules/          # Cursor rules (viktig for LLM-utvikling)
│   ├── README.md          # Oversikt over reglene
│   ├── project.md         # Hovedregler og faser
│   └── ...                # Flere fokus-spesifikke regler
├── .cursorrules.root      # Inkluderer alle regelfilene for Cursor
├── docs/                  # Dokumentasjon
│   ├── git-setup.md      # Git setup guide
│   └── README.md         # Detaljert dokumentasjon
├── scripts/               # Utility scripts
├── package.json          # Bun package config
├── .gitignore           # Git ignore rules
└── README.md            # Dette dokumentet
```

## 🐵 FASE 0: POC - "Tren apene"

**⚠️ VIKTIG:** Fase 0 må fullføres før videre utvikling.

**Test begge React og Vue 3:**
- Se `.cursorrules/frontend-evaluation.md` for detaljer
- Velg framework basert på LLM-generering kvalitet

**Apene som må testes:**
1. DoC PDF-parsing
2. ODBC-integrasjon (Jeeves)
3. Automatisk e-postprosessering
4. Excel-validering (100% nøyaktighet)
5. Bildevalidering

Se `.cursorrules/apes.md` for detaljerte krav.

## 📚 Dokumentasjon

- **Cursor Rules:** Se `.cursorrules/README.md`
- **Prosjektregler:** `.cursorrules/project.md`
- **Tech Stack:** `.cursorrules/tech-stack.md`
- **Package Manager:** `.cursorrules/bun.md`
- **Gitflow:** `.cursorrules/gitflow.md`

## ⚠️ Package Manager

**KRITISK:** Dette prosjektet bruker **Bun**, ikke npm eller pnpm.

Alle kommandoer skal bruke `bun`:
- `bun install` (i stedet for `npm install`)
- `bun add package-name` (i stedet for `npm install`)
- `bun run script` (i stedet for `npm run`)

## 🔗 Lenker

- **GitHub:** https://github.com/Isuldra/Produktregistrering
- **PRD:** Se `../Produktregistrering/registreringsmvp.md`

## 📝 Notater

- Prosjektet er i FASE 0 (POC)
- Frontend framework valges i POC-fasen
- Alle utviklere er LLM-er i Cursor

---

**Versjon:** 0.1.0  
**Status:** FASE 0 - POC  
**OneMed Norge**
