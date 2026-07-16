# About Me Slide (Slide 2) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun Slide 2 (About Me) menggunakan layout Split Grid (Kiri: Teks & Info, Kanan: Bingkai Foto) dengan gaya Minimalist Modern / Dark Tech menggunakan `pptxgenjs` di `src/index.ts`.

**Architecture:** Modifikasi `src/index.ts` untuk memperluas interface `PptxGenJSInstance` agar mendukung rounded rectangle shape. Menambahkan slide baru (Slide 2), merender background gelap, menata judul "ABOUT ME", paragraf deskripsi, informasi pendidikan, dan bingkai foto di sebelah kanan secara presisi.

**Tech Stack:** Node.js, TypeScript, PptxGenJS.

## Global Constraints
- Target output adalah presentasi `.pptx` berdimensi 16:9 (`pptx.layout = "LAYOUT_WIDE"`).
- Desain konsisten dengan Slide 1 (Background gelap `#0B0F19`, teks `#FFFFFF`, warna aksen `#38BDF8`, font Arial/Calibri).
- Path output: `output/portfolio.pptx`.

---

### Task 1: Add Slide 2 (About Me) Layout and Content

**Files:**
- Modify: `src/index.ts`

**Interfaces:**
- Consumes: Token desain, PptxGenJS instance.
- Produces: Slide 2 (About Me) lengkap dengan teks, sub-info, dan bingkai foto.

- [ ] **Step 1: Write the code changes**

Update `src/index.ts` untuk memperluas interface shapes dan merender slide kedua:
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

interface PptxGenJSInstance extends pptxgen {
  shapes: {
    RECTANGLE: "rect";
    ROUNDED_RECTANGLE: "roundRect";
  };
}

function generatePortfolio(): void {
  const pptx = new pptxgen() as PptxGenJSInstance;
  pptx.layout = "LAYOUT_WIDE"; // 16:9 widescreen (13.33 x 7.5 inches)

  pptx.author = "I Made Ananda Ryan Viryavan";
  pptx.title = "Portfolio Deck";

  // ================= SLIDE 1: COVER =================
  const slide1 = pptx.addSlide();

  // Background Slide 1
  slide1.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // 1. Nama Utama (Center-Aligned)
  slide1.addText("I MADE ANANDA RYAN VIRYAVAN", {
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
  slide1.addShape(pptx.shapes.RECTANGLE, {
    x: 6.04,
    y: 3.1,
    w: 1.25,
    h: 0.03,
    fill: { color: TOKENS.COLORS.ACCENT },
    line: { color: TOKENS.COLORS.ACCENT }
  });

  // 3. Tagline & Pendidikan
  slide1.addText("Computer Science Student @ BINUS University • Building & Designing Digital Products", {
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
  slide1.addText("nayr040404@gmail.com   •   linkedin.com/in/imadeanandaryan   •   github.com/scofieldolf   •   web-porto-ryan.vercel.app", {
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

  // ================= SLIDE 2: ABOUT ME =================
  const slide2 = pptx.addSlide();

  // Background Slide 2
  slide2.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // A. Judul Kategori (Top-Left)
  slide2.addText("ABOUT ME", {
    x: 0.8,
    y: 0.8,
    w: 4.0,
    h: 0.5,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 24,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  // B. Kolom Kiri: Paragraf Deskripsi (Lebar 60% = 7.2)
  slide2.addText(
    "Saya adalah mahasiswa Ilmu Komputer di Universitas Bina Nusantara yang berfokus pada pengembangan aplikasi web interaktif berbasis data spasial. Melalui proyek pemetaan real-time seperti waspadaGempa dan GeoWatch Indonesia, saya menggabungkan logika backend dengan integrasi API kebencanaan (BMKG, USGS, PVMBG) untuk menyajikan visualisasi data yang responsif, informatif, dan mudah diakses.",
    {
      x: 0.8,
      y: 1.8,
      w: 7.2,
      h: 3.2,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 16,
      color: TOKENS.COLORS.PRIMARY,
      lineSpacing: 22
    }
  );

  // C. Kolom Kiri: Sub-Info Pendidikan & Lokasi
  slide2.addText(
    "Bina Nusantara University  •  Bachelor of Science in Computer Science (2023 - 2027)\nTangerang, Banten, Indonesia",
    {
      x: 0.8,
      y: 5.2,
      w: 7.2,
      h: 0.8,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 12,
      color: TOKENS.COLORS.SECONDARY
    }
  );

  // D. Kolom Kanan: Bingkai Foto Profil (Placeholder)
  // Bingkai Rounded Rectangle (x: 8.8, y: 1.8, w: 3.8, h: 4.5)
  slide2.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 8.8,
    y: 1.8,
    w: 3.8,
    h: 4.5,
    fill: { color: "111827" },
    line: { color: TOKENS.COLORS.ACCENT, width: 2 }
  });

  // Label Teks di Tengah Bingkai
  slide2.addText("[ Foto Profil / Profile Photo ]", {
    x: 8.8,
    y: 1.8,
    w: 3.8,
    h: 4.5,
    align: "center",
    valign: "middle",
    fontFace: TOKENS.FONTS.BODY,
    fontSize: 12,
    color: TOKENS.COLORS.SECONDARY
  });

  // Save presentation
  pptx.writeFile({ fileName: "output/portfolio.pptx" })
    .catch((err: unknown) => {
      throw new Error(err instanceof Error ? err.message : "Error writing file");
    });
}

generatePortfolio();
```

- [ ] **Step 2: Run verify command**

Run: `npm run typecheck && npm run dev`
Expected: Compile TypeScript sukses tanpa error dan generator berjalan lancar untuk meng-output file `output/portfolio.pptx`.

- [ ] **Step 3: Commit**

```bash
git add src/index.ts
git commit -m "feat: add Slide 2 About Me split layout"
```
