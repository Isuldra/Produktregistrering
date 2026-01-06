# Tailwind CSS v4 Cursor Rules

Source: https://tailwindcss.com/blog/tailwindcss-v4  
Goal: Prevent agents from applying Tailwind v3 expectations in Tailwind v4 projects. Assume v4 unless repos explicitly pin an older version.

## Mindset

- Treat v4 as a redesign. **Do not** back-port v3 conventions without checking v4 docs.
- Prefer CSS-native features over JavaScript configuration.
- Verify whether a utility/variant still exists before using it; many were renamed or removed.
- Lean on official upgrade guide and automated codemod when migrating legacy code.

## 1. Setup & Installation

- **Single-line entry point**: add `@import "tailwindcss";` to ditt globale stylesheet. Dette henter hele rammeverket uten config.
- **Ingen standard config-fil**: Lag `tailwind.config.js` kun når du trenger custom plugins skrevet i JavaScript.
- **Package-split**:
  - `tailwindcss` – rammeverkets kjerne
  - `@tailwindcss/cli` – kommandolinjeverktøy (installer separat)
  - `@tailwindcss/postcss` – PostCSS plugin (installer kun hvis pipeline forventer plugin)
  - `@tailwindcss/vite` – offisiell Vite-plugin (anbefalt med Vite)
- **CLI eksempel**:

  ```bash
  npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch
  ```

- **Build tools**: Bruk førstegenerasjons plugin for Vite. Ellers behold bundlerens native CSS-pipeline; ingen Tailwind-spesifikke loadere trengs.

### Do (v4 default)

```css
/* src/styles/app.css */
@import "tailwindcss";
```

### Don't (v3-only pattern)

```css
/* src/styles/app.css */
/* Fjern disse direktivene i v4-prosjekter */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

```js
// tailwind.config.js — kun nødvendig for spesialtilpasninger
import { defineConfig } from "tailwindcss";

export default defineConfig({
  // Optional: kun når du må opt-inn til spesial scanning eller plugins.
});
```

## 2. Engine & Performance

- Ny høytytende engine: full builds opptil 5× raskere, inkrementelle builds 100×+ raskere.
- Ingen JIT-modus toggle; JIT-oppførsel er standard.
- Unngå manuelle purge-steg—automatisk content detection håndterer tree-shaking.

## 3. CSS-First Configuration

- Konfigurer via CSS direktiver i stedet for `theme.extend`.
- Tokens kaskaderer; senere `@theme` blokker overstyrer tidligere verdier.
- Bruk CSS-moduler/scoping om stacken tilbyr det; Tailwind respekterer cascade layers.

### Do

```css
/* src/styles/theme.css */
@import "tailwindcss";

@theme {
  --font-family-sans: "Inter", system-ui, sans-serif;
  --spacing-tight: 0.875rem;
  --color-brand: oklch(0.69 0.17 233);
}

@theme {
  --color-brand-muted: color-mix(in oklab, var(--color-brand) 80%, white 20%);
}
```

### Don't

```js
// tailwind.config.js — v3-style theme extension
export default {
  theme: {
    extend: {
      colors: {
        brand: "#2563eb",
      },
    },
  },
};
```

## 4. Design Tokens som CSS-variabler

- Alle Tailwind tokens leveres som CSS-variabler (`--color-*`, `--spacing-*`, `--font-size-*`, etc.).
- Referer tokens direkte i custom CSS, f.eks. `box-shadow: 0 1px 2px var(--shadow-sm);`.
- Foretrekk CSS-variabler fremfor `theme()` helper.
- Tailwind registrerer custom properties for bedre ytelse og gradientanimasjoner.

### Do

```css
.card {
  background: var(--color-slate-950);
  color: var(--color-slate-50);
  padding: var(--spacing-6);
  box-shadow: 0 8px 16px var(--shadow-lg);
}
```

### Don't

```css
.card {
  /* v3 helper — erstatt med CSS-variabler */
  background: theme("colors.slate.950");
  padding: theme("spacing.6");
}
```

## 5. Modern CSS Integration

- Utilities map direkte til moderne CSS features:
  - Cascade layers sikrer forutsigbar ordering uten `@layer`.
  - Registrerte custom properties gir glattere animasjoner og lavere layout-kost.
  - `color-mix()` støtter blanding av variabler og `currentColor`.
- Bruk moderne fargerom (f.eks. `oklch`) for theming; default palett støtter P3-gamut.

## 6. Automatic Content & Imports

- v4 gjør automatisk content discovery—ingen `content: []` nødvendig.
- Native CSS `@import` støttes; splitt Tailwind-drevet CSS på flere filer fritt.
- Ved nye templatedir (server-rendered strings, etc.), bekreft at Tailwind kan detektere dem; ellers opt-inn via config.

### Do

```css
/* src/styles/index.css */
@import "tailwindcss";
@import "./components/buttons.css";
@import "./layouts/marketing.css";
```

### Don't

```js
// tailwind.config.js — redundant i v4 med standard pipeline
export default {
  content: ["./src/**/*.html", "./src/**/*.{js,ts,jsx,tsx}"],
};
```

## 7. Utilities, Variants & Directives

- Arbitrary values eksisterer, men bruk tokens der du kan.
- Dynamiske utilities aksepterer gyldige CSS-verdier uten theme-extensions.
- `data-*` og attribute variants fungerer out of the box (`data-[state=open]:opacity-100`).
- Nye direktiver:
  - `@utility` – skriv egne utilities i CSS.
  - `@plugin` – pakk sett av utilities/varianter i ren CSS.
  - `@variant` – definer varianter via native selectors/media queries.
- Stable varianter leses venstre-til-høyre; hold ordenen intensjonal.

### Do

```html
<button
  class="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-white transition
         data-[state=loading]:cursor-wait data-[state=loading]:opacity-60"
>
  Save Changes
</button>
```

```css
@utility btn-pill {
  border-radius: var(--radius-full);
  padding-inline: var(--spacing-4);
  padding-block: var(--spacing-2);
}
```

### Don't

```js
// tailwind.config.js — v3 plugin API
module.exports = {
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".btn-pill": {
          borderRadius: "9999px",
          paddingInline: "1rem",
          paddingBlock: "0.5rem",
        },
      });
    },
  ],
};
```

## 8. Nye & Utvidede Muligheter

- **Container queries**: Bruk `@container`-varianten (`@md:bg-slate-100`). Sett scopes med `@container` eller `container-type`.
- **3D transforms**: Utilities for perspektiv, rotate/translate langs Z-aksen, backface-visibility.
- **Gradient suite**: Radial, konisk, interpolation mode-kontroll, gradient-stopp via CSS-variabler.
- **`@starting-style` variant**: Bygg entry/exit-transisjoner i ren CSS (`@starting-style:opacity-0`).
- **`not-*` variant**: Target elementer som ikke matcher en variant (`not-hover:bg-gray-200`).
- Nye utilities/varianter: `color-scheme`, `field-sizing`, `inert`, forbedrede shadow utilities, forbedret `scroll-*`.

### Do

```html
<section class="container-type:inline-size">
  <article class="@md:grid @md:grid-cols-2 gap-6 rounded-3xl bg-white/5 p-6">
    <figure class="transform-gpu perspective-1000 @md:rotate-y-6">
      <!-- media -->
    </figure>
    <div class="space-y-4">
      <h2 class="text-2xl font-semibold">Rich container-aware layout</h2>
      <p class="text-slate-200/80">
        Resize the card to see @container variants kick in.
      </p>
    </div>
  </article>
</section>
```

### Don't

```html
<!-- v3 approach med custom plugin og @media -->
<section class="card">
  <!-- Krever bespoke CSS @media og plugin utilities -->
</section>
```

## 9. Adferdsendringer & Depresieringer

- Border utilities arver `currentColor`; spesifiser grå farger eksplisitt (`border border-gray-200`).
- `ring` default er 1px og bruker `currentColor`; legg til `ring-2`/`ring-blue-500` for tykkere/annerm farger.
- Fjernet opacity helpers (`text-opacity-*`, `bg-opacity-*`). Bruk slash syntax (`text-blue-500/60`).
- Nye flex helpers: `grow`, `grow-0`, `shrink`, `shrink-0` erstatter `flex-grow-*`/`flex-shrink-*`.
- `decoration-slice` er erstattet av standard `box-decoration-slice`.
- Legacy `corePlugins` disabling er fjernet; stol på den mindre default footprinten.

### Do

```html
<div class="rounded-xl border border-slate-200/70 p-6 ring-2 ring-blue-500/40">
  <h3 class="text-slate-900">Explicit border and ring colors</h3>
  <p class="text-slate-600/80">
    Use slash opacity and new grow/shrink utilities.
  </p>
  <button
    class="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-white grow"
  >
    Continue
  </button>
</div>
```

### Don't

```html
<div class="rounded-xl border ring">
  <!-- Border arver currentColor og ring er for subtil -->
</div>

<p class="text-blue-500 text-opacity-60">
  <!-- Fjern text-opacity-* utilities i v4 -->
</p>

<!-- Legacy v3 (ikke bruk i v4) -->
<!-- <button class="flex-grow">...</button> -->
```

## 10. Migrasjonsplan

1. Oppgrader dependencies (`tailwindcss@latest` + tooling).
2. Erstatt eksisterende CSS-entry med `@import "tailwindcss";`.
3. Fjern utdaterte `content` arrays og purge-konfig.
4. Oversett `theme.extend` til `@theme`-blokker.
5. Bytt deprecated utilities til ny syntaks (slash-opacitet, `grow`, etc.).
6. Gjennomgå border/ring for farge/bredde.
7. Bruk container queries eller nye varianter der de erstatter custom plugins.
8. Kjør build; stol på rask inkrementell oppdatering.
9. Bruk official upgrade guide eller CLI codemod ved større kodebaser.

## 11. Quick Reference

| Task              | v3 Approach                                    | v4 Approach                     |
| ----------------- | ---------------------------------------------- | ------------------------------- |
| Enable Tailwind   | `@tailwind base/components/utilities` + config | `@import "tailwindcss";`        |
| Customize colors  | `theme.extend.colors`                          | `@theme { --color-brand: ... }` |
| Opacity tweaks    | `text-opacity-50`                              | `text-{color}/50`               |
| Container queries | Plugin required                                | `@container` variants           |
| CLI command       | `npx tailwindcss`                              | `npx @tailwindcss/cli`          |
| PostCSS plugin    | Bundled in `tailwindcss`                       | `@tailwindcss/postcss` separert |

## 12. Pitfalls to Avoid

- Ikke gjenopprett gamle `tailwind.config.js` uten tungt grunnlag.
- Ikke miks slash opacity (`bg-red/50`) med `bg-opacity-*`.
- Test tredjeparts plugins; mange må levere v4-kompatible `@plugin`-direktiver.
- Verifiser hover-stiler på touch; Tailwind respekterer nå device hover capability.
- Valider arbitrary value syntaks: bruk parenteser rundt CSS-variabler (`bg-(--my-color)`).

## 13. Eksempel Migrering

| Scenario                 | v3 (Don't)                             | v4 (Do)                               |
| ------------------------ | -------------------------------------- | ------------------------------------- |
| Enable Tailwind          | `@tailwind base; @tailwind utilities;` | `@import "tailwindcss";`              |
| Add brand color          | `theme.extend.colors.brand`            | `@theme { --color-brand: ... }`       |
| Opacity tweak            | `text-opacity-60`                      | `text-blue-500/60`                    |
| Flex growth              | `flex-grow`                            | `grow`                                |
| Container responsiveness | Custom `@media` rules eller plugins    | `class="@lg:grid"` + `container-type` |
| Custom utility           | JS `addUtilities` plugin               | `@utility badge { ... }`              |
| Data state styling       | Extend variants i config               | `data-[state=open]:rotate-180`        |

## 14. Ressurser

- Release blog (obligatorisk lesning): https://tailwindcss.com/blog/tailwindcss-v4
- Upgrade guide & codemod: https://tailwindcss.com/docs/upgrade-guide
- Offisielle docs (v4 default): https://tailwindcss.com/docs

Hold denne guiden oppdatert med nye v4.x release notes. Bekreft alltid features i offisiell dokumentasjon før du antar v3-paritet.
