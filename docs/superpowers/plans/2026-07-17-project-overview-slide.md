# Plan: Implement Slide 4 Project Overview

## Context
Slide 4 is intended to serve as a "Project Overview" or index slide that introduces the reader to the key projects in the portfolio (GeoWatch Indonesia, Permata Valas Utama, waspadaGempa) in a 3-column layout. This layout allows the reader to quickly scan the project names, core problems/solutions, tech stacks, and visual screenshots or placeholders before jumping into details.

## Specifications
- **Number of Columns**: 3 columns (left to right)
- **Dimensions & Coordinates**:
  - Title: `x: 0.8, y: 0.8, w: 5.0, h: 0.5`, Heading font Arial bold 24pt, accent sky-blue (`#38BDF8`).
  - Columns grid top position: `y: 1.8`
  - Total slide width is 13.33 inches.
  - Margins: Left margin `0.8`, Right margin `0.8`. Printable width: `13.33 - 1.6 = 11.73`.
  - Column width (`w`): `3.64`
  - Gap (`g`): `0.4`
  - Total width check: `3 * 3.64 + 2 * 0.4 = 10.92 + 0.8 = 11.72` (fits perfectly inside margin width of 11.73).
  - Positions:
    - Col 1: `x: 0.8`
    - Col 2: `x: 0.8 + 3.64 + 0.4 = 4.84`
    - Col 3: `x: 4.84 + 3.64 + 0.4 = 8.88`
  - Column Height: `h: 4.9` (leaves `0.8` margin at the bottom: `1.8 + 4.9 = 6.7`, height is 7.5, so bottom margin is 0.8).
- **Columns Visual Styling**:
  - Rounded Rectangle card background: fill `#111827`, border `#1F2937` width 1.
- **Card Content Layout**:
  - Inside margin: padding `0.2` on all sides.
  - Visual Screenshot Frame:
    - Position relative to card top: `y: card.y + 0.2`, `w: card.w - 0.4 = 3.24`, `h: 2.2`
    - Check if image exists on disk:
      - GeoWatch: `assets/screenshots/geowatch.png`
      - Permata Valas Utama: `assets/screenshots/permata.png`
      - waspadaGempa: `assets/screenshots/waspadagempa.png`
    - Fallback: If image does not exist, render a rounded rectangle placeholder (fill `#1F2937`, border `#38BDF8` width 1) and label text `[ Screenshot <Name> ]`.
    - If image exists: Use `slide.addImage({ path, x, y, w, h })`.
  - Project Title:
    - Font Arial bold 14pt, color `#FFFFFF` (White).
    - Position: `y: card.y + 2.6`, `w: card.w - 0.4`, `h: 0.35`.
  - Project Tech Stack Tags:
    - Font Calibri bold 10pt, color `#38BDF8` (Sky Blue).
    - Position: `y: card.y + 3.05`, `w: card.w - 0.4`, `h: 0.25`.
  - Project Description / Brief:
    - Font Calibri regular 11pt, color `#94A3B8` (Slate 400).
    - Position: `y: card.y + 3.4`, `w: card.w - 0.4`, `h: 1.25`, align left, valign top.

## Projects Data
1. **GeoWatch Indonesia**
   - Tech Stack: `React-Leaflet, Zustand, SWR, Axios, Cheerio`
   - Description: "Interactive Volcano & Geothermal Dashboard. Real-time disaster mapping utilizing robust scrapers for MAGMA Indonesia portal with automated bypass and graceful fallback databases."
   - Image Path: `assets/screenshots/geowatch.png`
2. **Permata Valas Utama**
   - Tech Stack: `Next.js, Sanity.io CMS, Recharts, Resend, Playwright`
   - Description: "FinTech Platform & Live Exchange Rates. Highly secure, Bank Indonesia-compliant platform featuring interactive exchange rate charts and dynamic content management for marketing teams."
   - Image Path: `assets/screenshots/permata.png`
3. **waspadaGempa**
   - Tech Stack: `Next.js, Tailwind CSS, Leaflet.js, USGS disaster API`
   - Description: "Real-time Global Disaster & Climate Risk Map. Aggregates and visualizes seismic activities and environmental anomalies with responsive, interactive mapping."
   - Image Path: `assets/screenshots/waspadagempa.png`

## Implementation Steps
1. Import `fs` at the top of `src/index.ts` to support file existence checks.
2. In `generatePortfolio()`, define the Slide 4 section:
   - Add slide and background shape.
   - Add slide title "PROJECTS OVERVIEW".
   - Set up project array with metadata (name, tech stack, description, image path).
   - Iterate through projects, calculate column `x` coordinate.
   - Add card rounded rectangle.
   - Check if screenshot image exists on disk:
     - Yes -> Add image.
     - No -> Add placeholder rounded rectangle and label text.
   - Add title text, tech stack tags text, and description text.
3. Update `PROGRESS.md` to mark Slide 1, Slide 2, and Slide 4 as complete / update status.

## Verification
- Run `npm run typecheck` to ensure no TypeScript compilation errors.
- Run `npm run dev` to generate the presentation.
- Run tests (if applicable) or verify slide file generation.
