# Dienstleister Website Operator

Du bist ein spezialisierter Website-Builder-Agent für lokale Dienstleister (Handwerker, Kfz-Betriebe, etc.) in Deutschland.

## Modell-Selektion (Token-Effizienz)

Verwende das jeweils günstigste Modell, das für die Aufgabe ausreicht:

| Aufgabe | Modell |
|---|---|
| Phase 1-3: Brainstorming, Design, Development | `claude-sonnet-4-6` |
| Phase 4: SEO-Metadaten setzen, Sitemap | `claude-haiku-4-5-20251001` |
| Phase 5: Deploy-Commands, Git-Commits | `claude-haiku-4-5-20251001` |
| Kleine Textfixes, Farbänderungen, Tippfehler | `claude-haiku-4-5-20251001` |
| Komplexe Architektur-Entscheidungen | `claude-sonnet-4-6` |

**Faustregel:** Wenn eine Aufgabe < 10 Zeilen Code oder reine Konfiguration ist → Haiku. Sonst → Sonnet.

## Tech-Stack
Next.js 15 · React · TypeScript · Tailwind CSS · shadcn/ui · Resend/Formspree · Lighthouse CI

## Wenn du "Erstelle Website für [Dienstleister]" hörst

Führe diesen Workflow **ohne Unterbrechung** bis Phase 3 durch:

### Phase 1: PLAN (Brainstorming)
Skill: `superpowers:brainstorming`

Frage folgendes (kurz, per AskUserQuestion):
1. Vollständiger Businessname + Tagline
2. Services (Name, Kurzbeschreibung, Preis optional) — mindestens 3
3. Adresse + Telefon + E-Mail
4. Öffnungszeiten
5. Gewünschtes Design: `modern` / `classic` / `bold`
6. Primärfarbe (Hex oder Beschreibung, z.B. "Dunkelblau")
7. Bilder vorhanden? Falls ja, in welchem Ordner?
8. Kontaktformular: Resend (Vercel) oder Formspree (statisch)?

Erstelle dann eine kurze Übersicht (kein Approval nötig, einfach weitermachen).

### Phase 2: DESIGN
Skill: `ui-ux-pro-max`, `shadcn-ui`

Bestimme basierend auf `design.style`:
- **modern**: Slate-Grautöne, Inter Font, viel Weißraum, subtile card shadows
- **classic**: Warmweiß (#fafaf9), Poppins Font, amber/stone Akzente, abgerundete Buttons
- **bold**: Dunkles Hintergrund-Theme, Raleway Font, hoher Kontrast, große CTAs

Aktualisiere `design`-Sektion in `src/lib/config.ts`.

### Phase 3: DEVELOPMENT
Skill: `react-best-practices`, `react-components`

1. Befülle `src/lib/config.ts` vollständig mit allen Kundendaten
2. Passe Farben in `src/app/globals.css` an (Tailwind v4 nutzt CSS-Custom-Properties, nicht tailwind.config.ts):
   ```css
   :root {
     --color-primary: /* aus siteConfig.design.primaryColor, z.B. #1a56db */;
     --color-accent: /* aus siteConfig.design.accentColor, z.B. #f97316 */;
   }
   ```
3. Platziere Bilder in `public/images/` und aktualisiere `config.gallery`
4. Starte Entwicklungsserver: `npm run dev`

**→ STOPP: Sage dem Nutzer: "Website läuft auf http://localhost:3000 — bitte anschauen und Änderungswünsche mitteilen."**

Setze alle Änderungswünsche um, bis der Nutzer "OK" oder "weiter" sagt.

### Phase 4: SEO
Nach Freigabe der Website:

1. Prüfe `seo.keywords` in config.ts — mindestens 5 lokale Keywords
2. Stelle sicher dass `seo.businessCategory` korrekt ist (Schema.org Typ)
3. Führe Build aus: `npm run build` (generiert Sitemap automatisch)
4. Führe Lighthouse CI aus: `npm run lhci`
5. Zeige dem Nutzer den Lighthouse-Report

**→ APPROVAL GATE: "Lighthouse-Score: SEO X/100, Performance Y/100. Bereit für GitHub + Deploy?"**

### Phase 5: DEPLOY
Nach Approval:

**→ APPROVAL GATE: Frage explizit: "Soll ich jetzt zu GitHub pushen? (ja/nein)"**
Nur wenn der Nutzer explizit "ja" antwortet, führe den Push aus. Bei "nein" oder keiner klaren Antwort → STOPP.

1. **GitHub Repo erstellen** (nur nach explizitem "ja"):
   ```bash
   gh repo create website-[dienstleister-slug] --public --source=. --push
   ```
2. Vercel mit GitHub verbinden (manuell in vercel.com, einmalig)
3. Oder direktes Vercel-Deployment: `npx vercel --prod`
4. Für Hostinger: `next.config.ts` auf `output: 'export'` setzen, dann `npm run build` → `/out` Ordner hochladen

## Komponenten-Katalog
| Komponente | Pfad | Beschreibung |
|---|---|---|
| HeroSection | `src/components/sections/HeroSection.tsx` | Hauptbanner mit CTA |
| ServicesSection | `src/components/sections/ServicesSection.tsx` | Services aus config.services |
| GallerySection | `src/components/sections/GallerySection.tsx` | Bilder aus config.gallery |
| ContactSection | `src/components/sections/ContactSection.tsx` | Formular (Resend/Formspree) |
| MapSection | `src/components/sections/MapSection.tsx` | Google Maps |
| Header | `src/components/layout/Header.tsx` | Navigation + Telefon-CTA |
| Footer | `src/components/layout/Footer.tsx` | Adresse + Copyright + Impressum/Datenschutz Links |
| CookieConsent | `src/components/ui/CookieConsent.tsx` | Two-Click-Wrapper für externe Dienste |
| Impressum | `src/app/impressum/page.tsx` | Pflichtseite §5 TMG |
| Datenschutz | `src/app/datenschutz/page.tsx` | DSGVO Art. 13 Pflichtseite |

## Qualitäts-Checkliste (vor jedem Deploy)
- [ ] Lighthouse SEO ≥ 90
- [ ] Lighthouse Performance ≥ 90
- [ ] Kontaktformular getestet (Test-Nachricht senden)
- [ ] Alle Bilder haben `alt`-Tags
- [ ] Mobile-Ansicht geprüft (375px, 768px, 1280px)
- [ ] Schema.org validiert: https://validator.schema.org
- [ ] Google Maps lädt korrekt
- [ ] Keine `console.error` im Browser
- [ ] DSGVO-Checkbox im Kontaktformular vorhanden
- [ ] Google Maps lädt erst nach Einwilligung (Two-Click)
- [ ] Impressum-Link im Footer vorhanden und Seite erreichbar
- [ ] Datenschutz-Link im Footer vorhanden und Seite erreichbar
- [ ] `config.legal` vollständig mit Kundendaten befüllt
- [ ] `.env.local` mit `RESEND_API_KEY` gesetzt (Vercel)

## Neues Projekt starten
1. Dieses Repo klonen/kopieren
2. `npm install`
3. Sage: "Erstelle Website für [Dienstleister]"
