# Design-Spezifikation: Dienstleister-Website Basis-Projekt

**Datum:** 2026-03-24
**Status:** Approved
**Typ:** Basis-Template (wiederverwendbar für jedes neue Projekt)

---

## Kontext

Der Nutzer baut regelmäßig Websites für lokale Dienstleister (Handwerker, Autoaufbereiter, etc.). Bisher gibt es keine einheitliche Basis. Ziel ist ein einmaliges Setup eines Basis-Projekts, von dem jedes neue Projekt gestartet werden kann — mit integriertem Agent-Workflow, fertigem Tech-Stack und automatisierter SEO-Grundlage.

---

## Tech-Stack

| Komponente | Technologie | Begründung |
|---|---|---|
| Framework | Next.js 15 (App Router) | SSR = SEO out-of-the-box, Core Web Vitals optimiert |
| UI | React + Tailwind CSS + shadcn/ui | Professionelles Design ohne Custom-CSS-Chaos |
| Sprache | TypeScript | Typ-Sicherheit, bessere Entwicklererfahrung |
| E-Mail | Resend (npm: resend) | Moderner E-Mail-Versand für Next.js API Routes |
| Kontaktform Fallback | Formspree (für statischen Export) | Wenn kein Server verfügbar (Hostinger static) |
| Hosting (Test) | Vercel | 1-Klick-Deployment, API Routes laufen als Serverless Functions |
| Hosting (Live) | Hostinger (statischer Export) | `next export` für statisches HTML — Kontaktform via Formspree |
| SEO-Monitoring | Lighthouse CI | Automatischer Score-Check bei jedem Build |

---

## Projektstruktur

```
basis-projekt/
├── CLAUDE.md                          ← Operator-Handbuch (Workflow-Definition)
├── docs/superpowers/specs/            ← Design-Specs je Kundenprojekt
├── src/
│   ├── app/
│   │   ├── layout.tsx                 ← Root-Layout + SEO-Metadaten (Next.js Metadata API)
│   │   ├── page.tsx                   ← Homepage (Komposition aus Sections)
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts           ← Kontaktformular-API Route (Resend, nur Vercel; Hostinger nutzt Formspree)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   └── sections/
│   │       ├── HeroSection.tsx        ← Hauptbanner mit CTA
│   │       ├── ServicesSection.tsx    ← Leistungsübersicht (Cards)
│   │       ├── GallerySection.tsx     ← Bild-Galerie
│   │       ├── ContactSection.tsx     ← Kontaktformular
│   │       └── MapSection.tsx         ← Google Maps Embed
│   └── lib/
│       ├── config.ts                  ← ZENTRALE KONFIGURATION (einzige Datei die je Projekt geändert wird)
│       └── seo.ts                     ← Schema.org + Meta-Tag Utilities
├── public/images/                     ← Kundenbilder
├── package.json
├── tailwind.config.ts
├── next.config.ts
├── vercel.json                        ← Vercel-Deployment-Config
└── lighthouserc.json                  ← Lighthouse CI Config (Score ≥ 90)
```

---

## Zentrale Konfiguration (`src/lib/config.ts`)

Die einzige Datei, die für jedes neue Kundenprojekt angepasst wird. Alle Komponenten lesen daraus automatisch.

```typescript
export const siteConfig = {
  business: {
    name: string,           // "Mustermann Kfz-Aufbereitung"
    tagline: string,        // "Ihr Fahrzeug. Unser Handwerk."
    phone: string,
    email: string,
    address: {
      street: string,
      city: string,
      zip: string,
      country: string,      // "DE"
    },
    googleMapsUrl: string,  // Google Maps Embed-URL
    openingHours: string[], // ["Mo-Fr 08:00-18:00", "Sa 09:00-14:00"]
  },
  services: Array<{
    title: string,
    description: string,
    icon: string,           // shadcn/ui Lucide Icon Name
    price?: string,         // Optional: "ab 49€"
  }>,
  gallery: Array<{
    src: string,
    alt: string,
  }>,
  design: {
    primaryColor: string,   // "#1a56db"
    accentColor: string,    // "#f97316"
    font: string,           // "Inter" | "Poppins" | "Raleway"
    style: "modern" | "classic" | "bold",
    // modern  = klare Linien, viel Weißraum, serifenlose Fonts, subtile Schatten
    // classic = warme Töne, dezente Texturen, leichte Rundungen, vertrauenswürdig
    // bold    = starke Kontraste, große Typografie, auffällige CTAs, jugendlich
  },
  contact: {
    provider: "resend" | "formspree", // resend = Vercel (API Route), formspree = Hostinger (statisch)
    resendApiKey?: string,    // Env-Variable: RESEND_API_KEY (nur bei provider: "resend")
    formspreeId?: string,     // Formspree Form-ID (nur bei provider: "formspree")
    recipientEmail: string,   // E-Mail-Adresse für eingehende Kontaktanfragen
  },
  seo: {
    keywords: string[],     // ["Autoaufbereitung München", "Fahrzeugpflege Bayern"]
    businessCategory: string, // Schema.org Typ: "LocalBusiness" | "AutoBodyShop" | "Plumber" etc.
    googleVerification?: string, // Google Search Console Verification
  },
}
```

---

## SEO-Implementierung

### Local SEO (Automatisch generiert aus config.ts)

1. **Schema.org LocalBusiness JSON-LD** — im `<head>` jeder Seite
   - Enthält: Name, Adresse, Telefon, Öffnungszeiten, Koordinaten
   - Generiert von `src/lib/seo.ts`

2. **Next.js Metadata API** — pro Seite
   - Title: `"[Service] in [Stadt] | [Businessname]"`
   - Description: automatisch aus Services generiert
   - Open Graph Tags (Social Media)
   - Canonical URL

3. **Technisches SEO**
   - `sitemap.xml` — `next-sitemap` Package, beim Build generiert
   - `robots.txt` — vorkonfiguriert
   - Automatische Bildoptimierung (Next.js `<Image>`)

4. **Lighthouse CI** (`lighthouserc.json`)
   - Threshold: SEO ≥ 90, Performance ≥ 90, Accessibility ≥ 80
   - Läuft bei `npm run build`
   - Bricht Build ab wenn Score zu niedrig

---

## Agent-Workflow (definiert in `CLAUDE.md`)

### Auslöser
Wenn der Nutzer sagt: *"Erstelle Website für [Dienstleister]"* oder ähnlich.

### Phasenablauf

```
Phase 1: PLAN-AGENT
  - Skills: superpowers:brainstorming
  - Fragt: Name, Services, Standort, Zielgruppe, Tonalität, Wunschfarben
  - Erstellt: Kurze Übersicht (Seitenstruktur + Farbvorschlag)
  - Läuft automatisch durch (kein Approval-Gate)

Phase 2: DESIGN-AGENT
  - Skills: ui-ux-pro-max, shadcn-ui
  - Definiert: Farbpalette, Typografie, Layout-Variante
  - Befüllt design-Sektion in config.ts
  - Läuft automatisch durch

Phase 3: DEVELOPMENT-AGENT
  - Skills: react-best-practices, react-components
  - Befüllt config.ts vollständig mit Kundendaten
  - Customized alle Komponenten
  - Startet: `npm run dev` → localhost:3000

  ⏸️ NUTZER REVIEW: Website läuft auf localhost:3000
  → Nutzer gibt Feedback / Änderungswünsche
  → Agent setzt Änderungen um → localhost aktualisiert
  → Repeat bis Nutzer sagt "OK"

Phase 4: SEO-AGENT
  - Generiert Schema.org JSON-LD für diesen Dienstleister
  - Setzt Meta-Titel und Descriptions
  - Führt Lighthouse CI aus → Report an Nutzer
  - Erstellt sitemap.xml

  ⏸️ APPROVAL GATE: "SEO-Report OK? Bereit für Deploy?"

Phase 5: DEPLOY-AGENT
  - Erstellt GitHub-Repository: `website-[dienstleister-slug]` (nur auf Aufforderung)
  - Initialisiert git, pusht Code zu GitHub
  - Vercel mit GitHub-Repo verbinden → automatische Deployments aktiv
  - Liefert: GitHub-Repo-URL + Vercel-Preview-URL
  - Für Hostinger: `npm run export` → statisches HTML im `/out`-Ordner
```

### Approval-Philosophie
- **Kein früher Approval** — Plan + Design + Development laufen durch
- **1 natürliches Review** — Nutzer sieht Website live auf localhost, gibt Feedback
- **1 formeller Approval** — vor dem Deploy (nach SEO-Check)

---

## Deployment-Strategie

### GitHub (Versionierung + CI/CD)
- Für **jedes neue Projekt** wird auf Aufforderung ein neues GitHub-Repository erstellt
- Repository-Name: `website-[dienstleister-slug]` (z.B. `website-mustermann-kfz`)
- Workflow: Code → Push zu GitHub → Vercel deployed automatisch
- Branches: `main` = Production, `preview/*` = Preview-Deployments

### Vercel (Testing via GitHub)
- Vercel mit GitHub-Repo verbunden (nicht Vercel CLI direkt)
- Jeder Push auf `main` → automatisches Production-Deployment
- Jeder Push auf anderen Branches → Preview-URL
- `vercel.json` vorkonfiguriert

### Hostinger (Live)
- `next.config.ts`: `output: 'export'` aktivierbar
- Script: `npm run export` → generiert `/out`-Verzeichnis (statisches HTML)
- Upload `/out` via FTP/SSH auf Hostinger
- **Achtung:** Statischer Export = keine Server-seitigen API Routes. Kontaktformular nutzt in diesem Fall Formspree (kostenloses Freemium, kein Backend nötig). Umschaltung via `config.ts`: `contact.provider: 'resend' | 'formspree'`

---

## Qualitäts-Checkliste (in `CLAUDE.md`)

Vor jedem Deploy muss gelten:
- [ ] Lighthouse SEO Score ≥ 90
- [ ] Lighthouse Performance Score ≥ 90
- [ ] Kontaktformular funktioniert (Test-E-Mail gesendet)
- [ ] Alle Bilder haben `alt`-Tags
- [ ] Mobile-Ansicht geprüft (375px, 768px)
- [ ] Schema.org validiert (schema.org/validator)
- [ ] Google Maps lädt korrekt
- [ ] Keine console.error im Browser

---

## Basis-Projekt Nutzung

```bash
# Für jedes neue Projekt:
1. Kopiere das Basis-Projekt in einen neuen Ordner
2. Sage Claude: "Erstelle Website für [Dienstleister XY]"
3. Claude führt den Workflow durch
4. Reviewe localhost:3000
5. Approve → SEO → Deploy
```
