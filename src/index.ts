import pptxgen from "pptxgenjs";
import fs from "fs";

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

  // ================= SLIDE 4: PROJECTS OVERVIEW =================
  const slide4 = pptx.addSlide();

  // Background Slide 4
  slide4.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // Judul Slide
  slide4.addText("PROJECTS OVERVIEW", {
    x: 0.8,
    y: 0.8,
    w: 5.0,
    h: 0.5,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 24,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  // Data 3 Proyek
  const projects = [
    {
      name: "GeoWatch Indonesia",
      tech: "React-Leaflet • Zustand • SWR • Axios • Cheerio",
      desc: "Interactive Volcano & Geothermal Dashboard. Real-time disaster mapping utilizing robust scrapers for MAGMA Indonesia portal with automated Cloudflare bypass and graceful fallback databases.",
      imagePath: "assets/screenshots/geowatch.png"
    },
    {
      name: "Permata Valas Utama",
      tech: "Next.js • Sanity.io CMS • Recharts • Resend • Playwright",
      desc: "FinTech Platform & Live Exchange Rates. Highly secure, Bank Indonesia-compliant platform featuring interactive exchange rate charts and dynamic content management for marketing teams.",
      imagePath: "assets/screenshots/permata.png"
    },
    {
      name: "waspadaGempa",
      tech: "Next.js • Tailwind CSS • Leaflet.js • USGS disaster API",
      desc: "Real-time Global Disaster & Climate Risk Map. Aggregates and visualizes seismic activities and environmental anomalies with responsive, interactive mapping.",
      imagePath: "assets/screenshots/waspadagempa.png"
    }
  ];

  const colW = 3.64;
  const colGap = 0.4;
  const colY = 1.8;
  const colH = 4.9;

  projects.forEach((proj, idx) => {
    const colX = 0.8 + idx * (colW + colGap);

    // 1. Gambar latar belakang kartu rounded rectangle
    slide4.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: colX,
      y: colY,
      w: colW,
      h: colH,
      fill: { color: "111827" },
      line: { color: "1F2937", width: 1 }
    });

    // 2. Render Screenshot / Placeholder di bagian atas kartu
    const imgX = colX + 0.2;
    const imgY = colY + 0.2;
    const imgW = colW - 0.4; // 3.24
    const imgH = 2.2;

    if (fs.existsSync(proj.imagePath)) {
      slide4.addImage({
        path: proj.imagePath,
        x: imgX,
        y: imgY,
        w: imgW,
        h: imgH
      });
    } else {
      // Fallback Visual Container
      slide4.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
        x: imgX,
        y: imgY,
        w: imgW,
        h: imgH,
        fill: { color: "1F2937" },
        line: { color: TOKENS.COLORS.ACCENT, width: 1 }
      });
      // Label Teks Placeholder
      slide4.addText(`[ Screenshot ${proj.name} ]`, {
        x: imgX,
        y: imgY,
        w: imgW,
        h: imgH,
        align: "center",
        valign: "middle",
        fontFace: TOKENS.FONTS.BODY,
        fontSize: 11,
        color: TOKENS.COLORS.SECONDARY
      });
    }

    // 3. Render Judul Proyek
    slide4.addText(proj.name, {
      x: colX + 0.2,
      y: colY + 2.6,
      w: colW - 0.4,
      h: 0.35,
      fontFace: TOKENS.FONTS.HEADING,
      fontSize: 16,
      color: TOKENS.COLORS.PRIMARY,
      bold: true
    });

    // 4. Render Tech Stack Tags
    slide4.addText(proj.tech, {
      x: colX + 0.2,
      y: colY + 3.05,
      w: colW - 0.4,
      h: 0.25,
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 10,
      color: TOKENS.COLORS.ACCENT,
      bold: true
    });

    // 5. Render Deskripsi
    slide4.addText(proj.desc, {
      x: colX + 0.2,
      y: colY + 3.4,
      w: colW - 0.4,
      h: 1.25,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 11,
      color: TOKENS.COLORS.SECONDARY,
      lineSpacing: 16
    });
  });

  // ================= SLIDE 5: CASE STUDY 1 =================
  const slide5 = pptx.addSlide();

  // Background Slide 5
  slide5.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // Judul Slide
  slide5.addText("CASE STUDY 1: GEOWATCH INDONESIA", {
    x: 0.8,
    y: 0.8,
    w: 7.0,
    h: 0.5,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 24,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  // Subtitle
  slide5.addText("Interactive Volcano & Geothermal Dashboard", {
    x: 0.8,
    y: 1.3,
    w: 7.0,
    h: 0.3,
    fontFace: TOKENS.FONTS.BODY,
    fontSize: 12,
    color: TOKENS.COLORS.SECONDARY
  });

  // Kolom Kiri: Visual Showcase
  const visualX = 0.8;
  const visualY = 1.8;
  const visualW = 4.8;
  const visualH = 4.9;
  const visualImgPath = "assets/screenshots/geowatch.png";

  if (fs.existsSync(visualImgPath)) {
    slide5.addImage({
      path: visualImgPath,
      x: visualX,
      y: visualY,
      w: visualW,
      h: visualH
    });
  } else {
    // Fallback Visual Container
    slide5.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: visualX,
      y: visualY,
      w: visualW,
      h: visualH,
      fill: { color: "111827" },
      line: { color: TOKENS.COLORS.ACCENT, width: 1 }
    });
    // Label Teks Placeholder
    slide5.addText("[ GeoWatch Indonesia Screenshot ]", {
      x: visualX,
      y: visualY,
      w: visualW,
      h: visualH,
      align: "center",
      valign: "middle",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 12,
      color: TOKENS.COLORS.SECONDARY
    });
  }

  // Kolom Kanan: Detail Case Study
  const detailX = 6.0;
  const detailW = 6.5;

  // 1. Problem Block
  slide5.addText("PROBLEM", {
    x: detailX,
    y: 1.8,
    w: detailW,
    h: 0.3,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 14,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  slide5.addText(
    "MAGMA Indonesia portal (PVMBG ESDM) only provides text-based static tables for volcano activity updates, lacking spatial visualizations. Gathering data also faces strict Cloudflare/Gateway scraper blockades.",
    {
      x: detailX,
      y: 2.15,
      w: detailW,
      h: 0.9,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 11,
      color: TOKENS.COLORS.PRIMARY,
      lineSpacing: 16
    }
  );

  // 2. Process Block
  slide5.addText("PROCESS", {
    x: detailX,
    y: 3.2,
    w: detailW,
    h: 0.3,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 14,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  slide5.addText(
    "Developed robust scrapers utilizing browser-like user agents and regex normalizations to bypass blockades. Built reactive map layers with React-Leaflet and optimized state synchronization with Zustand and SWR.",
    {
      x: detailX,
      y: 3.55,
      w: detailW,
      h: 1.0,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 11,
      color: TOKENS.COLORS.PRIMARY,
      lineSpacing: 16
    }
  );

  // 3. Solution & Result Block
  slide5.addText("SOLUTION & RESULT", {
    x: detailX,
    y: 4.75,
    w: detailW,
    h: 0.3,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 14,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  slide5.addText(
    "Delivered an interactive volcano map with dynamic real-time status levels (Awas, Siaga, Waspada, Normal). Implemented automatic graceful fallbacks to localized static databases during official portal downtime to ensure 99.9% uptime.",
    {
      x: detailX,
      y: 5.1,
      w: detailW,
      h: 1.2,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 11,
      color: TOKENS.COLORS.PRIMARY,
      lineSpacing: 16
    }
  );

  // ================= SLIDE 6: CASE STUDY 2 =================
  const slide6 = pptx.addSlide();

  // Background Slide 6
  slide6.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // Judul Slide
  slide6.addText("CASE STUDY 2: PERMATA VALAS UTAMA", {
    x: 0.8,
    y: 0.8,
    w: 7.0,
    h: 0.5,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 24,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  // Subtitle
  slide6.addText("FinTech Company Profile & Live Exchange Rates", {
    x: 0.8,
    y: 1.3,
    w: 7.0,
    h: 0.3,
    fontFace: TOKENS.FONTS.BODY,
    fontSize: 12,
    color: TOKENS.COLORS.SECONDARY
  });

  // Kolom Kiri: Visual Showcase
  const visualX2 = 0.8;
  const visualY2 = 1.8;
  const visualW2 = 4.8;
  const visualH2 = 4.9;
  const visualImgPath2 = "assets/screenshots/permata.png";

  if (fs.existsSync(visualImgPath2)) {
    slide6.addImage({
      path: visualImgPath2,
      x: visualX2,
      y: visualY2,
      w: visualW2,
      h: visualH2
    });
  } else {
    // Fallback Visual Container
    slide6.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: visualX2,
      y: visualY2,
      w: visualW2,
      h: visualH2,
      fill: { color: "111827" },
      line: { color: TOKENS.COLORS.ACCENT, width: 1 }
    });
    // Label Teks Placeholder
    slide6.addText("[ Permata Valas Utama Screenshot ]", {
      x: visualX2,
      y: visualY2,
      w: visualW2,
      h: visualH2,
      align: "center",
      valign: "middle",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 12,
      color: TOKENS.COLORS.SECONDARY
    });
  }

  // Kolom Kanan: Detail Case Study
  const detailX2 = 6.0;
  const detailW2 = 6.5;

  // 1. Problem Block
  slide6.addText("PROBLEM", {
    x: detailX2,
    y: 1.8,
    w: detailW2,
    h: 0.3,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 14,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  slide6.addText(
    "Need to present interactive foreign exchange tables and trend charts while enabling non-technical teams to update promotional content dynamically, adhering to Bank Indonesia's legal guidelines.",
    {
      x: detailX2,
      y: 2.15,
      w: detailW2,
      h: 0.9,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 11,
      color: TOKENS.COLORS.PRIMARY,
      lineSpacing: 16
    }
  );

  // 2. Process Block
  slide6.addText("PROCESS", {
    x: detailX2,
    y: 3.2,
    w: detailW2,
    h: 0.3,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 14,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  slide6.addText(
    "Integrated Sanity.io Headless CMS for dynamic content. Developed interactive exchange rate trend charts with Recharts, a live simulator calculator, transactional emails via Resend API, and implemented rigorous automated tests with Jest and Playwright.",
    {
      x: detailX2,
      y: 3.55,
      w: detailW2,
      h: 1.0,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 11,
      color: TOKENS.COLORS.PRIMARY,
      lineSpacing: 16
    }
  );

  // 3. Solution & Result Block
  slide6.addText("SOLUTION & RESULT", {
    x: detailX2,
    y: 4.75,
    w: detailW2,
    h: 0.3,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 14,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  slide6.addText(
    "Delivered a secure, dynamic, and fully verified FinTech web platform compliant with KUPU Bank Indonesia standards. The marketing team can now update campaigns autonomously without direct codebase modifications.",
    {
      x: detailX2,
      y: 5.1,
      w: detailW2,
      h: 1.2,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 11,
      color: TOKENS.COLORS.PRIMARY,
      lineSpacing: 16
    }
  );

  // ================= SLIDE 7: CASE STUDY 3 =================
  const slide7 = pptx.addSlide();

  // Background Slide 7
  slide7.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // Judul Slide
  slide7.addText("CASE STUDY 3: WASPADAGEMPA", {
    x: 0.8,
    y: 0.8,
    w: 7.0,
    h: 0.5,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 24,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  // Subtitle
  slide7.addText("Real-time Global Disaster & Climate Risk Map", {
    x: 0.8,
    y: 1.3,
    w: 7.0,
    h: 0.3,
    fontFace: TOKENS.FONTS.BODY,
    fontSize: 12,
    color: TOKENS.COLORS.SECONDARY
  });

  // Kolom Kiri: Visual Showcase
  const visualX3 = 0.8;
  const visualY3 = 1.8;
  const visualW3 = 4.8;
  const visualH3 = 4.9;
  const visualImgPath3 = "assets/screenshots/waspadagempa.png";

  if (fs.existsSync(visualImgPath3)) {
    slide7.addImage({
      path: visualImgPath3,
      x: visualX3,
      y: visualY3,
      w: visualW3,
      h: visualH3
    });
  } else {
    // Fallback Visual Container
    slide7.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: visualX3,
      y: visualY3,
      w: visualW3,
      h: visualH3,
      fill: { color: "111827" },
      line: { color: TOKENS.COLORS.ACCENT, width: 1 }
    });
    // Label Teks Placeholder
    slide7.addText("[ waspadaGempa Screenshot ]", {
      x: visualX3,
      y: visualY3,
      w: visualW3,
      h: visualH3,
      align: "center",
      valign: "middle",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 12,
      color: TOKENS.COLORS.SECONDARY
    });
  }

  // Kolom Kanan: Detail Case Study
  const detailX3 = 6.0;
  const detailW3 = 6.5;

  // 1. Problem Block
  slide7.addText("PROBLEM", {
    x: detailX3,
    y: 1.8,
    w: detailW3,
    h: 0.3,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 14,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  slide7.addText(
    "Need rapid, mobile-friendly visualizations of recent earthquakes, especially in Indonesia's seismically active Ring of Fire, to provide clear, actionable disaster risk awareness for the public.",
    {
      x: detailX3,
      y: 2.15,
      w: detailW3,
      h: 0.9,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 11,
      color: TOKENS.COLORS.PRIMARY,
      lineSpacing: 16
    }
  );

  // 2. Process Block
  slide7.addText("PROCESS", {
    x: detailX3,
    y: 3.2,
    w: detailW3,
    h: 0.3,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 14,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  slide7.addText(
    "Integrated USGS and BMKG disaster APIs for automated synchronization. Built dynamic geographical map layers with Leaflet.js, customizable magnitude indicators, and fully responsive layouts with Next.js and Tailwind CSS.",
    {
      x: detailX3,
      y: 3.55,
      w: detailW3,
      h: 1.0,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 11,
      color: TOKENS.COLORS.PRIMARY,
      lineSpacing: 16
    }
  );

  // 3. Solution & Result Block
  slide7.addText("SOLUTION & RESULT", {
    x: detailX3,
    y: 4.75,
    w: detailW3,
    h: 0.3,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 14,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  slide7.addText(
    "Delivered an interactive seismic risk portal tracking global events in real-time. Magnitudes are color-coded for visual accessibility, and optimized mapping assets ensure fast load times and reliable performance on mobile devices.",
    {
      x: detailX3,
      y: 5.1,
      w: detailW3,
      h: 1.2,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 11,
      color: TOKENS.COLORS.PRIMARY,
      lineSpacing: 16
    }
  );

  // ================= SLIDE 8: DESIGN PROCESS =================
  const slide8 = pptx.addSlide();

  // Background Slide 8
  slide8.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // Judul Slide
  slide8.addText("DESIGN PROCESS", {
    x: 0.8,
    y: 0.8,
    w: 7.0,
    h: 0.5,
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 24,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  // Subtitle
  slide8.addText("Bridging engineering logic with visual systems", {
    x: 0.8,
    y: 1.3,
    w: 7.0,
    h: 0.3,
    fontFace: TOKENS.FONTS.BODY,
    fontSize: 12,
    color: TOKENS.COLORS.SECONDARY
  });

  // Data 3 Tahap Alur Kerja
  const stages = [
    {
      num: "01",
      title: "RESEARCH & STRUCTURE",
      desc: "Deconstruct complex business requirements and user personas. Establish a solid information architecture and technical mapping to ensure frontend navigation aligns with backend capabilities."
    },
    {
      num: "02",
      title: "VISUAL SYSTEM",
      desc: "Draft responsive wireframes in Figma. Establish a strict design system (consistent typography, unified color tokens, component library) to ensure visual coherence and interface efficiency."
    },
    {
      num: "03",
      title: "CODE & ITERATION",
      desc: "Translate design tokens directly into UI code (Next.js, Tailwind CSS, etc.). Conduct continuous refactoring, performance profiling, and iterative verification to bridge code quality with aesthetic precision."
    }
  ];

  const stageW = 3.64;
  const stageGap = 0.4;
  const stageY = 1.8;
  const stageH = 4.9;

  stages.forEach((stage, idx) => {
    const stageX = 0.8 + idx * (stageW + stageGap);

    // 1. Gambar latar belakang kartu rounded rectangle
    slide8.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: stageX,
      y: stageY,
      w: stageW,
      h: stageH,
      fill: { color: "111827" },
      line: { color: "1F2937", width: 1 }
    });

    // 2. Render Nomor Tahap (Besar)
    slide8.addText(stage.num, {
      x: stageX + 0.3,
      y: stageY + 0.25,
      w: 1.5,
      h: 0.7,
      fontFace: TOKENS.FONTS.HEADING,
      fontSize: 44,
      color: TOKENS.COLORS.ACCENT,
      bold: true
    });

    // 3. Render Judul Tahap
    slide8.addText(stage.title, {
      x: stageX + 0.3,
      y: stageY + 1.1,
      w: stageW - 0.6,
      h: 0.6,
      fontFace: TOKENS.FONTS.HEADING,
      fontSize: 15,
      color: TOKENS.COLORS.PRIMARY,
      bold: true
    });

    // 4. Render Deskripsi Tahap
    slide8.addText(stage.desc, {
      x: stageX + 0.3,
      y: stageY + 1.85,
      w: stageW - 0.6,
      h: 2.8,
      align: "left",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 11.5,
      color: TOKENS.COLORS.SECONDARY,
      lineSpacing: 18
    });
  });

  // ================= SLIDE 9: CONTACT / CTA =================
  const slide9 = pptx.addSlide();

  // Background Slide 9
  slide9.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 7.5,
    fill: { color: TOKENS.COLORS.BG },
    line: { color: TOKENS.COLORS.BG }
  });

  // Main Heading (Centered)
  slide9.addText("LET'S BUILD SOMETHING TOGETHER", {
    x: 1.66,
    y: 1.8,
    w: 10.0,
    h: 0.8,
    align: "center",
    valign: "middle",
    fontFace: TOKENS.FONTS.HEADING,
    fontSize: 36,
    color: TOKENS.COLORS.ACCENT,
    bold: true
  });

  // Subheading (Centered)
  slide9.addText("Always open to collaborating on web development, data visualization, and design systems.", {
    x: 1.16,
    y: 2.7,
    w: 11.0,
    h: 0.6,
    align: "center",
    valign: "middle",
    fontFace: TOKENS.FONTS.BODY,
    fontSize: 16,
    color: TOKENS.COLORS.SECONDARY
  });

  // Data 4 Kontak
  const contacts = [
    { label: "EMAIL", val: "nayr040404@gmail.com" },
    { label: "LINKEDIN", val: "linkedin.com/in/imadeanandaryan" },
    { label: "GITHUB", val: "github.com/scofieldolf" },
    { label: "PORTFOLIO", val: "web-porto-ryan.vercel.app" }
  ];

  const contactW = 2.68;
  const contactGap = 0.3;
  const contactY = 4.0;
  const contactH = 1.8;

  contacts.forEach((contact, idx) => {
    const contactX = 0.85 + idx * (contactW + contactGap);

    // 1. Gambar latar belakang kartu rounded rectangle
    slide9.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: contactX,
      y: contactY,
      w: contactW,
      h: contactH,
      fill: { color: "111827" },
      line: { color: "1F2937", width: 1 }
    });

    // 2. Render Label Kontak
    slide9.addText(contact.label, {
      x: contactX,
      y: contactY + 0.25,
      w: contactW,
      h: 0.3,
      align: "center",
      valign: "middle",
      fontFace: TOKENS.FONTS.HEADING,
      fontSize: 11,
      color: TOKENS.COLORS.ACCENT,
      bold: true
    });

    // 3. Render Nilai/Tautan Kontak
    slide9.addText(contact.val, {
      x: contactX + 0.1,
      y: contactY + 0.7,
      w: contactW - 0.2,
      h: 0.8,
      align: "center",
      valign: "top",
      fontFace: TOKENS.FONTS.BODY,
      fontSize: 11,
      color: TOKENS.COLORS.PRIMARY
    });
  });

  // Save presentation
  pptx.writeFile({ fileName: "output/portfolio.pptx" })
    .catch((err: unknown) => {
      throw new Error(err instanceof Error ? err.message : "Error writing file");
    });
}

generatePortfolio();
