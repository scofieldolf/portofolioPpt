# Skills and Tools Slide (Slide 3) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun Slide 3 (Skills & Tools) dengan 4 kartu kategori utama dalam format 2x2 Grid menggunakan `pptxgenjs` di `src/index.ts`.

**Architecture:** Modifikasi `src/index.ts` untuk menambahkan slide ketiga (Slide 3). Merender background gelap, menata judul slide "SKILLS & TOOLS", lalu meluncurkan rendering 4 kartu rounded rectangle secara dinamis berkoordinat absolut dengan isian daftar skill yang berformat rapi di dalam kartu tersebut.

**Tech Stack:** Node.js, TypeScript, PptxGenJS.

## Global Constraints
- Target output adalah presentasi `.pptx` berdimensi 16:9 (`pptx.layout = "LAYOUT_WIDE"`).
- Desain konsisten dengan slide sebelumnya (Background gelap `#0B0F19`, teks `#FFFFFF`, warna aksen `#38BDF8`, warna kartu `#111827`, border kartu `#1F2937`).
- Path output: `output/portfolio.pptx`.

---

### Task 1: Add Slide 3 (Skills & Tools) Layout and Cards

**Files:**
- Modify: `src/index.ts`

**Interfaces:**
- Consumes: Token desain, PptxGenJS instance.
- Produces: Slide 3 lengkap dengan judul kategori dan 4 kartu skill 2x2 Grid.

- [ ] **Step 1: Write the code changes**

Update `src/index.ts` untuk menyisipkan rendering Slide 3 di bawah Slide 2:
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

  // ================= SLIDE 3: SKILLS & TOOLS =================
  const slide3 = pptx.addSlide();

  // Background Slide 3
  slide3.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // Judul Slide
  slide3.addText("SKILLS & TOOLS", {
    x: 0.8,
    y: 0.8,
    w: 5.0,
    h: 0.5,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 24,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  // Data 4 Kartu Grid 2x2
  const cards = [
    {
      x: 0.8,
      y: 1.8,
      w: 5.66,
      h: 2.25,
      title: "DEVELOPMENT & APIS",
      lines: [
        { label: "Languages: ", val: "TypeScript, JavaScript, Python, Java, C++, SQL, Bash" },
        { label: "Backend: ", val: "FastAPI, Spring Boot, Node.js, REST APIs" },
        { label: "Testing: ", val: "JUnit, Cypress" }
      ]
    },
    {
      x: 6.86,
      y: 1.8,
      w: 5.66,
      h: 2.25,
      title: "AI/RAG & DATA SCIENCE",
      lines: [
        { label: "Core AI/RAG: ", val: "LangChain, OpenAI APIs, ChromaDB, Vector Embeddings" },
        { label: "Data: ", val: "Pandas, NumPy, Data Analysis" },
        { label: "Evaluation: ", val: "RAGAS Evaluation Framework" }
      ]
    },
    {
      x: 0.8,
      y: 4.45,
      w: 5.66,
      h: 2.25,
      title: "CLOUD, DEVOPS & INFRASTRUCTURE",
      lines: [
        { label: "Containers: ", val: "AWS, Docker, Kubernetes, Helm" },
        { label: "GitOps/CI-CD: ", val: "ArgoCD, GitHub Actions, Jenkins, Terraform" },
        { label: "Monitoring: ", val: "Datadog, OPA/Rego, Linux, Git, Microservices" }
      ]
    },
    {
      x: 6.86,
      y: 4.45,
      w: 5.66,
      h: 2.25,
      title: "DESIGN & PRODUCTIVITY TOOLS",
      lines: [
        { label: "UI/UX Design: ", val: "Figma, Design Systems, Responsive Web Layouts" },
        { label: "Creative: ", val: "Adobe Premiere Pro, Adobe Photoshop, Adobe Illustrator" },
        { label: "Process: ", val: "Agile, Scrum, Version Control" }
      ]
    }
  ];

  // Render 4 Kartu secara terstruktur
  cards.forEach((card) => {
    // 1. Gambar latar belakang kartu rounded rectangle
    slide3.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: card.x,
      y: card.y,
      w: card.w,
      h: card.h,
      fill: { color: "111827" },
      line: { color: "1F2937", width: 1 }
    });

    // 2. Render Judul Kartu (di atas)
    slide3.addText(card.title, {
      x: card.x + 0.3,
      y: card.y + 0.15,
      w: card.w - 0.6,
      h: 0.3,
      fontFace: TOKENS.FONTS.HEADING,
      fontSize: 13,
      color: TOKENS.COLORS.ACCENT,
      bold: true
    });

    // 3. Render Baris-Baris Skill secara berurutan di dalam kartu
    const formattedTextObjects = card.lines.map((line, idx) => {
      return [
        { text: line.label, options: { bold: true, color: TOKENS.COLORS.PRIMARY } },
        { text: line.val + (idx < card.lines.length - 1 ? "\n" : ""), options: { color: TOKENS.COLORS.SECONDARY } }
      ];
    }).flat();

    slide3.addText(formattedTextObjects, {
      x: card.x + 0.3,
      y: card.y + 0.55,
      w: card.w - 0.6,
      h: card.h - 0.7,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 10.5,
      lineSpacing: 16
    });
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
Expected: Typecheck lulus tanpa error, eksekusi selesai, dan menghasilkan presentasi lengkap di `output/portfolio.pptx`.

- [ ] **Step 3: Commit**

```bash
git add src/index.ts
git commit -m "feat: add Slide 3 Skills and Tools 2x2 grid"
```
