# Package Manager: Bun

**⚠️ KRITISK:** Dette prosjektet bruker **Bun** som package manager, IKKE npm eller pnpm.

**Alle kommandoer skal bruke `bun` i stedet for `npm` eller `pnpm`.**

---

## Bun Setup

**Installer Bun (hvis ikke allerede installert):**
```bash
curl -fsSL https://bun.sh/install | bash
```

**Verifiser installasjon:**
```bash
bun --version
```

---

## Standard Kommandoer (Bun)

### Installere dependencies
```bash
# I stedet for: npm install
bun install

# Installere spesifikk pakke
# I stedet for: npm install package-name
bun add package-name

# Installere dev dependency
# I stedet for: npm install -D package-name
bun add -d package-name
```

### Kjøre scripts
```bash
# I stedet for: npm run dev
bun run dev

# I stedet for: npm run build
bun run build

# I stedet for: npm run test
bun run test

# I stedet for: npm start
bun start
```

### Eksekvere filer
```bash
# Bun kan også kjøre TypeScript/JavaScript direkte (raskere enn node)
# I stedet for: node script.js
bun script.js

# I stedet for: node --loader ts-node/esm script.ts
bun script.ts
```

### Oppdatere packages
```bash
# I stedet for: npm update
bun update

# I stedet for: npm outdated
bun outdated
```

### Fjerne packages
```bash
# I stedet for: npm uninstall package-name
bun remove package-name
```

---

## package.json Scripts

**Alle scripts i `package.json` kjøres med `bun run`:**

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "test": "vitest",
    "test:e2e": "playwright test"
  }
}
```

**Kjøring:**
```bash
bun run dev
bun run build
bun run test
bun run test:e2e
```

---

## CI/CD (GitHub Actions)

**Oppdater GitHub Actions workflow til å bruke Bun:**

```yaml
name: CI/CD
on: [push]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
        with:
          bun-version: latest
      - run: bun install
      - run: bun run build
      - run: bun run test
```

---

## Fordeler med Bun

1. **Mye raskere** - Opptil 10x raskere enn npm
2. **Native TypeScript support** - Ingen behov for ts-node
3. **Built-in bundler** - Kan bruke Bun som alternativ til Vite (valgfritt)
4. **Bedre performance** - Raskere installasjon og eksekvering

---

## Migrasjon fra npm/pnpm

**Hvis du har eksisterende `package-lock.json` eller `pnpm-lock.yaml`:**
```bash
# Slett gamle lock files
rm package-lock.json pnpm-lock.yaml yarn.lock

# Installer med Bun (Bun lager bun.lockb)
bun install
```

---

## Bun-spesifikke Features

**Bun kan også brukes som runtime:**
```bash
# Kjøre TypeScript direkte
bun run script.ts

# Kjøre med environment variables
bun --env-file=.env.local run script.ts
```

**Bun kan også brukes som test runner:**
```bash
# I stedet for: npm test (som kjører vitest)
bun test
```

---

## Viktig for LLM/Cursor-utvikling

**⚠️ ALLTID bruk `bun` i stedet for `npm` eller `pnpm`:**

- `bun install` ikke `npm install`
- `bun add` ikke `npm install`
- `bun run` ikke `npm run`
- `bun test` ikke `npm test`
- `bun x` for å kjøre npx-pakker (f.eks. `bun x create-vite`)

---

## package.json

**Bun bruker standard `package.json`** - ingen spesielle endringer nødvendig.

**Bun lager `bun.lockb`** (binær lock file) i stedet for `package-lock.json` eller `pnpm-lock.yaml`.

---

## .gitignore

**Bun lock file skal IKKE ignoreres** (motsatt av npm):
```gitignore
# Bun lock file skal committes
# IKKE legg til bun.lockb i .gitignore
```

---

**Status:** ✅ Bun er standard package manager  
**Husk:** ALLE kommandoer skal bruke `bun` i stedet for `npm` eller `pnpm`

