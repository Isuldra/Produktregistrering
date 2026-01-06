# PIDESTALLENE - Low-Risk Components (Build After Apes)

**⚠️ VIKTIG:** Disse kan bygges etter at apene er bevist fungerer slik som tiltenkt.

**Ikke start på disse før:**
- Alle POC-er i fase 0 er fullført og godkjent
- GO/NO-GO beslutning er tatt til å fortsette
- Apene er integrert i produksjonssystemet (fase 1 fullført)

---

## 🏛️ UI/UX Design og Styling

### FASE 2: Minimal UI for CM (1 uke)

**Framework:** Vue 3 + TypeScript + Vite  
**UI:** Tailwind CSS v4 (uten Shadcn i MVP)  
**Form validering:** VeeValidate + Zod  
**PDF-visning:** @tato30/vue-pdf  
**Bildevalidering:** Canvas API

### Komponenter

#### Inntak-side for Category Manager

**Essensielle funksjoner:**
- Drag & drop for Excel, bilder, og DoC
- Sanntids validering med visuell feedback
- Statusindikator per fil (pending/valid/invalid)
- Feilrapport
- Eksport av godkjente produkter

#### PDF DoC-visning

**Funksjoner:**
- Innebygd PDF-viewer (@tato30/vue-pdf)
- Valideringsresultat ved siden av PDF
- Markering av funn (GTIN, produsentnr, gyldighetsdato)

#### E-postmal-sender

**Funksjoner:**
- Forhåndsutfylte maler
- Dynamiske felt (produktnavn, produsentnr, manglende felt)
- Maltyper: Nytt produkt, Mangler, Påminnelse

> **📝 Notat:** Advanced features (batch operations, custom templates, statistics) legges til etter MVP.

---

## 🏛️ Dashboards og Visualisering

### FASE 3: Automatisering og eksport (3 dager)

**Dashboard for CM (basis versjon):**
- Oversikt over produkter med status (pending/validated/approved/rejected)
- Statistikk over valideringsfeil
- Produktliste med filtrering og søk

**Advanced dashboards (post-MVP):**
- Avansert statistikk og rapportering
- Trendanalyse
- Leverandør-overvåking

---

## 🏛️ Auth-system (JWT + bcrypt)

### FASE 4: Auth, testing og produksjonsdrift (1 uke)

**Autentisering (MVP):**
- Bcrypt password hashing
- JWT access token (60 min)
- Basic rate limiting på login-endepunkt

**API-endepunkter:**
- `POST /api/auth/register` - Registrer bruker
- `POST /api/auth/login` - Logg inn (JWT)
- `POST /api/auth/refresh` - Forny token

**Autorisasjon (RBAC):**
- **CM (Category Manager):** Full tilgang til egne produkter
- **Admin:** Full tilgang til alle produkter

> **📝 Notat:** Refresh tokens og avansert session management kan legges til i fase 2.

**Tidligere fase (FASE 2):**
- Enkel innlogging (hardkodet passord, ingen JWT ennå)
- Kun for lokal utvikling og testing

---

## 🏛️ CI/CD Pipeline

### FASE 4: Auth, testing og produksjonsdrift (1 uke)

**GitHub Actions workflow (basis):**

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

  deploy:
    needs: build-and-test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Railway
        run: railway up
```

**Miljøvariabler:**
```bash
DB_URL=mysql://...
S3_ENDPOINT=https://...
S3_BUCKET=product-attachments
JWT_SECRET=...
SMTP_HOST=...
SMTP_USER=...
SMTP_PASS=...
```

> **📝 Notat:** Advanced CI/CD (staging environments, blue-green deployment) kan legges til senere ved behov.

---

## 🏛️ Database-schema

### FASE 1: Integrer "apene" i produksjonssystem

**MVP:** SQLite (enkel, ingen ekstra kostnad)  
**Produksjon senere:** MySQL 8 (PlanetScale/Railway)

### Tabeller

#### Products-tabell
```sql
CREATE TABLE products (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  gtin VARCHAR(14) UNIQUE NOT NULL,
  manufacturer_number VARCHAR(100) NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  specification_b TEXT NOT NULL,
  description_c TEXT NOT NULL,
  short_name_no VARCHAR(30),
  country_code CHAR(2) NOT NULL,
  license_number VARCHAR(100),
  status ENUM('pending','validated','approved','rejected') DEFAULT 'pending',
  assigned_cm VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_gtin (gtin)
);
```

#### Attachments-tabell
```sql
CREATE TABLE attachments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  product_id BIGINT NOT NULL,
  type ENUM('image','datasheet','doc','excel') NOT NULL,
  object_key VARCHAR(255) NOT NULL,
  size_bytes INT NOT NULL,
  validation_status ENUM('pending','valid','invalid') DEFAULT 'pending',
  validation_errors JSON,
  metadata JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);
```

#### Validations-tabell
```sql
CREATE TABLE validations (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  product_id BIGINT NOT NULL,
  validation_type VARCHAR(50) NOT NULL,
  status ENUM('pass','fail') NOT NULL,
  message TEXT,
  details JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  INDEX idx_product_type (product_id, validation_type)
);
```

#### Email-log tabell
```sql
CREATE TABLE email_log (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  product_id BIGINT,
  recipient VARCHAR(255) NOT NULL,
  template_type ENUM('initial','reminder','validation_failed','validation_success') NOT NULL,
  sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  response_received_at TIMESTAMP NULL,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);
```

#### ODBC sync log
```sql
CREATE TABLE odbc_sync_log (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  sync_type ENUM('jeeves_articles','multiland_register') NOT NULL,
  records_processed INT,
  records_new INT,
  records_updated INT,
  sync_started_at TIMESTAMP,
  sync_completed_at TIMESTAMP,
  status ENUM('running','completed','failed') DEFAULT 'running',
  error_message TEXT
);
```

### MySQL-migrering (FASE 4)

- Migrer fra SQLite til MySQL 8
- Oppdater connection strings
- Test alle queries og migrations

---

## 🏛️ Testing og Kvalitetssikring

### Unit-testing (løpende under utvikling)

**Framework:** Vitest  
**Dekningsgrad:** Fokus på kritiske validatorer (ikke 80% coverage som mål)

**Prioritet:**
- GTIN mod-10 algoritme
- Enhet-deteksjon i spesifikasjon
- Excel-parsing edge cases

### Integrasjonstesting (fase 1)

**Framework:** Supertest  
**Basis scenarioer:**
- Excel-validering med test-filer
- DoC PDF-parsing
- API-endepunkter

### End-to-end testing (fase 4)

**Framework:** Playwright (kun kritiske flows)

**Scenarioer:**
- Komplett opplastingsflyt (happy path)
- Validering med feilmeldinger

> **📝 Notat:** Omfattende testing kommer etter MVP er levert og validert av brukere. Fokus på manuelle tester i starten.

---

## 🏛️ Sikkerhetstiltak

### Basis (MVP)

- TLS 1.3 påkrevd (håndteres av Railway/Render)
- Input validation på alle API-endepunkter
- SQL injection beskyttelse via ORM/prepared statements
- File upload size limits

### FASE 5: Hardening og polish (2 dager)

- Sikkerhetstesting
- Ytelsesoptimalisering
- Virus-scanning (ClamAV)
- Backup-rutiner

> **📝 Notat:** Advanced sikkerhetstiltak (CSP headers, security audits) legges til etter MVP er i produksjon.

---

## 🏛️ Backup og Monitoring

### Backup (FASE 4)

- Daglig automated backup av MySQL-database
- S3 bucket versjonering aktivert
- Backup retention: 30 dager

### Overvåking (basis)

- Uptime monitoring (UptimeRobot gratis tier)
- Application logs (Railway/Render innebygd)
- Error tracking kan legges til senere ved behov

> **📝 Notat:** Advanced monitoring (Sentry, Datadog) legges til ved behov etter produksjonssetting.

---

## 🏛️ Dokumentasjon

### Basis (MVP)

- README med setup-instruksjoner
- API-dokumentasjon (kommentarer i kode)
- Kort brukermanual for CM (1-2 sider)

### Post-MVP

- Omfattende dokumentasjon
- Video-tutorials
- API-dokumentasjon med Swagger/OpenAPI

---

## Summary: When to Build Pedestals

| Pedestal | Phase | Prerequisites |
|----------|-------|---------------|
| Database-schema | FASE 1 | Apene er bevist fungerer |
| Minimal UI | FASE 2 | FASE 1 fullført |
| Dashboards | FASE 3 | FASE 2 fullført |
| Auth-system | FASE 4 | FASE 3 fullført |
| CI/CD | FASE 4 | FASE 3 fullført |
| Testing | FASE 4 | FASE 1-3 fullført |
| Hardening | FASE 5 | FASE 1-4 fullført |

**Husk:** Ingen av disse skal bygges før apene er bevist fungerer i POC-fasen!

