# Git Setup Guide - Produktregistreringssystem

**Repository:** https://github.com/Isuldra/Produktregistrering.git

---

## 1. Initialiser Git Repository

Hvis dette ikke allerede er et git-repo:

```bash
cd "/Users/andreaselvethun/Documents/Claude prosjekt/Produktregistreringsrobot"
git init
```

---

## 2. Velg Autentisering: SSH vs HTTPS

### SSH (Anbefalt for produksjon)

**Fordeler:**

- Ingen passord ved hver push/pull
- Sikrere enn HTTPS med tokens
- Bedre for automatisering

**Sett opp SSH:**

1. **Sjekk om du har SSH key:**

   ```bash
   ls -la ~/.ssh
   # Se etter id_rsa.pub eller id_ed25519.pub
   ```

2. **Hvis du ikke har SSH key, opprett en:**

   ```bash
   ssh-keygen -t ed25519 -C "din-email@example.com"
   # Trykk Enter for standard filplassering
   # Sett passphrase (anbefalt) eller trykk Enter for ingen
   ```

3. **Legg til SSH key til GitHub:**

   ```bash
   # Kopier public key
   cat ~/.ssh/id_ed25519.pub
   # eller
   cat ~/.ssh/id_rsa.pub

   # Gå til GitHub Settings > SSH and GPG keys > New SSH key
   # Lim inn public key
   ```

4. **Test SSH tilkobling:**

   ```bash
   ssh -T git@github.com
   # Du skal se: "Hi Isuldra! You've successfully authenticated..."
   ```

5. **Sett remote med SSH:**
   ```bash
   git remote add origin git@github.com:Isuldra/Produktregistrering.git
   # eller hvis remote allerede eksisterer:
   git remote set-url origin git@github.com:Isuldra/Produktregistrering.git
   ```

### HTTPS (Enklere for start)

**Fordeler:**

- Raskere å sette opp
- Fungerer uten SSH key

**Sett opp HTTPS:**

```bash
git remote add origin https://github.com/Isuldra/Produktregistrering.git
# eller hvis remote allerede eksisterer:
git remote set-url origin https://github.com/Isuldra/Produktregistrering.git
```

**⚠️ Merk:** Du må bruke Personal Access Token (PAT) i stedet for passord når du pusher.

---

## 3. Verifiser Remote

```bash
git remote -v
# Skal vise:
# origin  git@github.com:Isuldra/Produktregistrering.git (fetch)
# origin  git@github.com:Isuldra/Produktregistrering.git (push)
```

---

## 4. Første Commit

```bash
# Legg til alle filer
git add .

# Commit med beskrivende melding
git commit -m "Initial commit: Cursor rules and project structure"

# Push til GitHub
git push -u origin main
```

---

## 5. Branch Strategy

**For dette prosjektet:**

- `main` - Produksjonsklar kode
- `develop` - Utviklingsgren (valgfritt)
- `feature/*` - Nye features
- `poc/*` - POC-tester (FASE 0)

**Eksempel:**

```bash
# Opprett feature branch
git checkout -b poc/frontend-framework-test

# Når ferdig, merge til main
git checkout main
git merge poc/frontend-framework-test
```

---

## 6. .gitignore er allerede opprettet

`.gitignore` filen er opprettet og inneholder:

- `node_modules/`
- `.env` filer
- Build artifacts (`dist/`, `build/`)
- IDE settings
- Database filer
- Logs

---

## 7. Commit Message Konvensjoner

**Format:**

```
type(scope): description

[optional body]

[optional footer]
```

**Types:**

- `feat`: Ny feature
- `fix`: Bug fix
- `docs`: Dokumentasjon
- `style`: Formatering
- `refactor`: Refaktorering
- `test`: Tester
- `chore`: Vedlikehold

**Eksempler:**

```
feat(poc): Test React PDF viewer implementation
fix(validation): Excel validation 100% accuracy achieved
docs(cursor-rules): Add frontend framework evaluation
```

---

## 8. Hvis du vil bytte fra HTTPS til SSH

```bash
# Sjekk nåværende remote
git remote -v

# Bytt til SSH
git remote set-url origin git@github.com:Isuldra/Produktregistrering.git

# Test
git remote -v
```

---

## 9. Verifiser Alt Fungerer

```bash
# Sjekk status
git status

# Sjekk remote
git remote -v

# Test pull (hvis repo ikke er tomt)
git pull origin main

# Test push (hvis du har commits)
git push origin main
```

---

## Anbefaling

**For LLM/Cursor-utvikling:**

- **SSH er anbefalt** - Ingen passord/token nødvendig ved hver push
- **Enklere automatisering** - CI/CD fungerer bedre med SSH
- **Sikrere** - Bedre enn HTTPS med tokens

**Hvis du vil bruke SSH:**

1. Følg steg 2.1 (SSH setup) over
2. Test SSH tilkobling
3. Sett remote med SSH URL

---

## Troubleshooting

**Hvis git push feiler:**

```bash
# Sjekk remote URL
git remote -v

# Hvis HTTPS, prøv med token eller bytt til SSH
# Hvis SSH, sjekk SSH key:
ssh -T git@github.com
```

**Hvis du får "permission denied":**

- Sjekk at SSH key er lagt til GitHub
- Sjekk at du har tilgang til repoet
- Prøv `ssh -T git@github.com` for å teste

**Hvis remote allerede er satt til annet repo:**

```bash
# Fjern gammel remote
git remote remove origin

# Legg til ny remote
git remote add origin git@github.com:Isuldra/Produktregistrering.git
```

---

**Status:** ⚠️ KREVER SETUP  
**Neste steg:** Følg steg 2 (SSH eller HTTPS) og push første commit
