# Cover Slide (Slide 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun Slide 1 (Cover) berformat 16:9 widescreen dengan gaya Minimalist Modern / Dark Tech menggunakan `pptxgenjs` di proyek Node.js.

**Architecture:** Modifikasi entrypoint `src/index.ts` untuk mengimpor `pptxgenjs`, mengatur layout ke widescreen, menerapkan styling token (warna background `#0B0F19`, font, aksen), menambahkan elemen visual cover, dan menulis file `.pptx` ke folder `output/`.

**Tech Stack:** Node.js, TypeScript, PptxGenJS.

## Global Constraints
- Target output adalah presentasi `.pptx` berdimensi 16:9 (`pptx.layout = "LAYOUT_WIDE"`).
- Styling token: Background gelap `#0B0F19`, warna aksen `#38BDF8` untuk dekorasi, font Arial/Calibri.
- Path output: `output/portfolio.pptx`.

---

### Task 1: Setup Design Tokens & Initial Layout

**Files:**
- Modify: `src/index.ts`

**Interfaces:**
- Produces: Definisi warna, font, dan inisialisasi PptxGenJS instance yang dikonfigurasi widescreen 16:9.

- [ ] **Step 1: Write the code changes**

Update `src/index.ts` untuk mendeklarasikan token desain dan menginisialisasi presentasi:
```typescript
import pptxgen from "pptxgenjs";

// Design Tokens
const TOKENS = {
  COLORS: {
    BG: "0B0F19",       // Deep Slate Black
    PRIMARY: "FFFFFF",  // Pure White
    SECONDARY: "94A3B8",// Slate 400
    ACCENT: "38BDF8"    // Sky Blue
  },
  FONTS: {
    HEADING: "Arial",
    BODY: "Calibri"
  }
};

function generatePortfolio(): void {
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE"; // 16:9 widescreen
  
  // Set meta properties
  pptx.author = "I Made Ananda Ryan Viryavan";
  pptx.title = "Portfolio Deck";
  
  // Create first slide
  const slide = pptx.addSlide();
  
  // Apply Background Color (using a full-slide rectangle shape)
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // Save presentation
  pptx.writeFile({ fileName: "output/portfolio.pptx" })
    .then(() => {
      console.log("Portfolio saved successfully to output/portfolio.pptx");
    })
    .catch((err: unknown) => {
      console.error("Error writing file:", err);
    });
}

generatePortfolio();
```

- [ ] **Step 2: Run verify command**

Run: `npm run typecheck && npm run dev`
Expected: Program berjalan tanpa type error dan menampilkan tulisan "Portfolio saved successfully to output/portfolio.pptx".

- [ ] **Step 3: Commit**

```bash
git add src/index.ts
git commit -m "feat: setup pptx layout and design tokens"
```

---

### Task 2: Implement Slide 1 Cover Elements

**Files:**
- Modify: `src/index.ts`

**Interfaces:**
- Consumes: Presentasi PptxGenJS, token desain.
- Produces: Slide 1 lengkap dengan Nama Utama, Garis Aksen, Tagline, dan Kontak Footer yang diletakkan terpusat.

- [ ] **Step 1: Write the code changes**

Update `src/index.ts` untuk menambahkan komponen cover secara presisi (terpusat):
```typescript
import pptxgen from "pptxgenjs";

// Design Tokens
const TOKENS = {
  COLORS: {
    BG: "0B0F19",       // Deep Slate Black
    PRIMARY: "FFFFFF",  // Pure White
    SECONDARY: "94A3B8",// Slate 400
    ACCENT: "38BDF8"    // Sky Blue
  },
  FONTS: {
    HEADING: "Arial",
    BODY: "Calibri"
  }
};

function generatePortfolio(): void {
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE"; // 16:9 widescreen (13.33 x 7.5 inches)
  
  pptx.author = "I Made Ananda Ryan Viryavan";
  pptx.title = "Portfolio Deck";
  
  const slide = pptx.addSlide();
  
  // Background
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // 1. Nama Utama (Center-Aligned)
  // W: 10 inches, X: (13.33 - 10)/2 = 1.66 inches
  slide.addText("I MADE ANANDA RYAN VIRYAVAN", {
    x: 1.66,
    y: 2.2,
    w: 10.0,
    h: 0.8,
    align: "center",
    valign: "middle",
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 44,
    color: TOKENS.COLORS.PRIMARY,
    bold: true
  });

  // 2. Garis Aksen Pembatas (Divider)
  // W: 1.25 inches (120px), H: 0.03 inches (~3px), X: (13.33 - 1.25)/2 = 6.04 inches
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 6.04,
    y: 3.1,
    w: 1.25,
    h: 0.03,
    fill: { color: TOKENS.COLORS.ACCENT },
    line: { color: TOKENS.COLORS.ACCENT }
  });

  // 3. Tagline & Pendidikan
  // W: 11 inches, X: (13.33 - 11)/2 = 1.16 inches
  slide.addText("Computer Science Student @ BINUS University • Building & Designing Digital Products", {
    x: 1.16,
    y: 3.4,
    w: 11.0,
    h: 0.6,
    align: "center",
    valign: "middle",
    fontFace: TOKENS.FONTS.BODY,
    fontSize: 16,
    color: TOKENS.COLORS.SECONDARY
  });

  // 4. Kontak Footer
  // W: 12 inches, X: (13.33 - 12)/2 = 0.66 inches
  slide.addText("nayr040404@gmail.com   •   linkedin.com/in/imadeanandaryan   •   github.com/scofieldolf   •   web-porto-ryan.vercel.app", {
    x: 0.66,
    y: 6.2,
    w: 12.0,
    h: 0.4,
    align: "center",
    valign: "middle",
    fontFace: TOKENS.FONTS.BODY,
    fontSize: 11,
    color: TOKENS.COLORS.SECONDARY
  });

  pptx.writeFile({ fileName: "output/portfolio.pptx" })
    .then(() => {
      console.log("Portfolio saved successfully to output/portfolio.pptx");
    })
    .catch((err: unknown) => {
      console.error("Error writing file:", err);
    });
}

generatePortfolio();
```

- [ ] **Step 2: Run verify command**

Run: `npm run typecheck && npm run dev`
Expected: Presentasi berhasil di-generate. Verifikasi keberadaan file di `output/portfolio.pptx`.

- [ ] **Step 3: Commit**

```bash
git add src/index.ts
git commit -m "feat: add cover slide elements and typography"
```
