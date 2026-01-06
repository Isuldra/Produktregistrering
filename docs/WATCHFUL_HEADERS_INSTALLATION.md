# Installeringsguide: cursor-watchful-headers (FASE 1-2+)

**⚠️ IKKE installer nå - vent til etter FASE 0 POC**

Denne guiden er lagret for fremtidig bruk når prosjektet har vokst og strukturen er stabilisert.

---

## Når å installere

**Kriterier for installering:**

- ✅ FASE 0 POC er fullført
- ✅ Frontend framework er valgt (React eller Vue 3)
- ✅ Backend struktur er etablert
- ✅ Prosjektet har 50+ filer
- ✅ Struktur er relativt stabil (ikke hyppige endringer)

---

## Installering

### 1. Installer cursor-watchful-headers

```bash
# Klon repository
git clone https://github.com/johnbenac/cursor-watchful-headers.git

# Kjør install script
python cursor-watchful-headers/install.py

# Installer Python dependency
pip install watchdog==3.0.0

# Slett klonet repo (filer er kopiert til prosjekt root)
rm -rf cursor-watchful-headers
```

### 2. Konfigurer `.watchlist`

**Eksempel `.watchlist` for dette prosjektet:**

```
# Backend API
src/api/**/*.ts
src/api/**/*.js

# Validators
src/validators/**/*.ts

# Services
src/services/**/*.ts

# Utils
src/utils/**/*.ts

# Frontend components (React)
src/components/**/*.tsx
src/components/**/*.ts

# Frontend components (Vue)
src/components/**/*.vue
src/composables/**/*.ts

# Views/Pages
src/views/**/*.tsx
src/views/**/*.vue
src/pages/**/*.tsx
src/pages/**/*.vue

# Shared schemas
shared/schemas/**/*.ts
shared/types/**/*.ts

# Scripts
scripts/**/*.ts

# Config files
*.config.ts
*.config.js
tsconfig.json
vite.config.ts
```

### 3. Konfigurer `.donotwatchlist`

**Eksempel `.donotwatchlist` for dette prosjektet:**

```
# Dependencies
node_modules
dist
build
out

# Test files (kan inneholde sensitiv data)
test-files/.*

# Generated files
*.tsbuildinfo
bun.lockb
*.log

# Dokumentasjon (behold manuell kontroll)
docs/.*
.*\.md$

# Cursor rules (behold manuell kontroll)
\.cursorrules\.root
\.cursorrules/.*

# Git
\.git/.*
```

### 4. Tilpass watcher.py (valgfritt)

Hvis du vil støtte TypeScript/TSX/Vue filer eksplisitt:

```python
COMMENT_SYNTAX = {
    '.py': {'start': '# ', 'end': ''},
    '.js': {'start': '// ', 'end': ''},
    '.ts': {'start': '// ', 'end': ''},
    '.tsx': {'start': '// ', 'end': ''},
    '.vue': {'start': '// ', 'end': ''},
    '.jsx': {'start': '// ', 'end': ''},
    '.md': {'start': '<!-- ', 'end': ' -->'},
    # ... eksisterende
}
```

---

## Bruk

### Start watcher

```bash
# I bakgrunnen
python watcher.py &

# Eller i egen terminal
python watcher.py
```

### Stop watcher

```bash
# Finn prosess
ps aux | grep watcher.py

# Kill prosess
kill <PID>
```

---

## Sikkerhet for eksisterende struktur

**⚠️ VIKTIG:** Sikre at watcher ikke overskriver regelfilene i `.cursorrules/` eller `.cursorrules.root`.

**Løsning:**

- Bruk `.donotwatchlist` for å ekskludere `.cursorrules/` og `.cursorrules.root`
- Watcher skal ikke endre filer i `.cursorrules/`
- Alle regelfiler beholdes manuelt vedlikeholdt

---

## Verifisering

Etter installering:

1. **Verifiser at `.cursorrules/` og `.cursorrules.root` ikke er endret:**

   ```bash
   git status .cursorrules.root .cursorrules/
   ```

2. **Test at headers legges til i kode-filer:**

   - Opprett en test-fil i `src/`
   - Verifiser at header legges til automatisk

3. **Sjekk at prosjektstruktur oppdateres:**

- Legg til ny fil i `src/`
- Verifiser at `.cursorrules/README.md` oppdateres hvis watcher håndterer struktur (ellers oppdater manuelt)

---

## Vedlikehold

**Hold `.watchlist` oppdatert:**

- Når nye mapper legges til
- Når filtyper endres
- Når struktur endres

**Hold `.donotwatchlist` oppdatert:**

- Når nye mapper skal ekskluderes
- Når test-struktur endres

---

## Troubleshooting

**Watcher oppdaterer filer i `.cursorrules/`:**

- Legg til `.cursorrules/.*` og `.cursorrules\.root` i `.donotwatchlist`
- Restart watcher

**Headers legges ikke til:**

- Verifiser at filen er i `.watchlist`
- Sjekk at filtypen støttes i `COMMENT_SYNTAX`
- Restart watcher

**Watcher krasjer:**

- Sjekk Python-version (krever Python 3.7+)
- Verifiser at `watchdog` er installert
- Sjekk fil-tilganger

---

**Status:** Ikke installert - vent til etter FASE 0 POC  
**Oppdatert:** 2025-01-XX
