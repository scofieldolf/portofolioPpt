# Specifications: Slide 3 - Skills & Tools (2x2 Grid Layout)

Dokumen ini mendefinisikan spesifikasi desain visual dan konten untuk Slide 3 (Skills & Tools) portofolio I Made Ananda Ryan Viryavan.

## 1. Metadata Slide
- **Nomor Slide**: 3
- **Judul Slide**: Skills & Tools
- **Gaya**: Minimalist Modern / Dark Tech
- **Layout**: 2x2 Grid Layout (4 Kategori Kartu Utama)
- **Aspek Rasio**: 16:9

## 2. Design Tokens
- **Background Color**: `#0B0F19` (Deep Slate Black)
- **Card Background Color**: `#111827` (Slate 950 / Dark Gray)
- **Card Border Color**: `#1F2937` (Slate 800)
- **Primary Text Color**: `#FFFFFF` (Pure White)
- **Secondary Text Color**: `#94A3B8` (Slate 400)
- **Accent Color**: `#38BDF8` (Sky Blue)
- **Heading Font**: `Arial` (Sans-Serif, Bold)
- **Body Font**: `Calibri` (Sans-Serif, Regular)

## 3. Komposisi Tata Letak & Elemen Visual

```
+-------------------------------------------------------------+
|  SKILLS & TOOLS                                             |
|                                                             |
|  +-----------------------+     +-----------------------+    |
|  | DEVELOPMENT & APIS    |     | AI/RAG & DATA SCIENCE |    |
|  | Languages...          |     | Core AI/RAG...        |    |
|  +-----------------------+     +-----------------------+    |
|                                                             |
|  +-----------------------+     +-----------------------+    |
|  | CLOUD & DEVOPS        |     | DESIGN & PRODUCT      |    |
|  | Providers...          |     | UI/UX...              |    |
|  +-----------------------+     +-----------------------+    |
+-------------------------------------------------------------+
```

### A. Judul Kategori (Top-Left)
- **Teks**: `SKILLS & TOOLS`
- **Gaya**: `Arial`, Bold, Uppercase
- **Ukuran**: 24pt
- **Warna**: `#38BDF8`
- **Letak**: `x: 0.8`, `y: 0.8`, `w: 5.0`, `h: 0.5`

### B. Dimensi Kartu (2x2 Grid)
- **Lebar Kartu (`w`)**: 5.66
- **Tinggi Kartu (`h`)**: 2.25
- **Baris 1**: `y: 1.8`
  - Kolom 1 (Kiri): `x: 0.8`
  - Kolom 2 (Kanan): `x: 6.86`
- **Baris 2**: `y: 4.45`
  - Kolom 1 (Kiri): `x: 0.8`
  - Kolom 2 (Kanan): `x: 6.86`
- **Gaya Kartu**: Rounded Rectangle (`roundRect`), fill `#111827`, border `#1F2937` tebal 1pt.

### C. Konten Kartu

#### Kartu 1: Development & APIs (Kiri Atas)
- **Judul**: `DEVELOPMENT & APIS` (Arial, 13pt, Bold, warna `#38BDF8`, letak di dalam kartu: margin-top `0.15` dari batas atas kartu).
- **Isi Teks**:
  `Languages: TypeScript, JavaScript, Python, Java, C++, SQL, Bash`
  `Backend: FastAPI, Spring Boot, Node.js, REST APIs`
  `Testing: JUnit, Cypress`
- **Gaya Isi**: `Calibri`, Regular, 10.5pt, warna `#FFFFFF` (label) & `#94A3B8` (keterangan), Align Left, Valign Top.

#### Kartu 2: AI/RAG & Data Science (Kanan Atas)
- **Judul**: `AI/RAG & DATA SCIENCE` (Arial, 13pt, Bold, warna `#38BDF8`)
- **Isi Teks**:
  `Core AI/RAG: LangChain, OpenAI APIs, ChromaDB, Vector Embeddings`
  `Data Processing: Pandas, NumPy, Data Analysis`
  `Evaluation: RAGAS Evaluation Framework`
- **Gaya Isi**: `Calibri`, Regular, 10.5pt, warna `#FFFFFF` & `#94A3B8`, Align Left, Valign Top.

#### Kartu 3: Cloud, DevOps & Infrastructure (Kiri Bawah)
- **Judul**: `CLOUD, DEVOPS & INFRASTRUCTURE` (Arial, 13pt, Bold, warna `#38BDF8`)
- **Isi Teks**:
  `Cloud & Containers: AWS (Amazon Web Services), Docker, Kubernetes, Helm`
  `GitOps & CI/CD: ArgoCD, GitHub Actions, Jenkins, Terraform`
  `Monitoring & Platform: Datadog, OPA/Rego, Linux, Git, Microservices`
- **Gaya Isi**: `Calibri`, Regular, 10.5pt, warna `#FFFFFF` & `#94A3B8`, Align Left, Valign Top.

#### Kartu 4: Design & Productivity Tools (Kanan Bawah)
- **Judul**: `DESIGN & PRODUCTIVITY TOOLS` (Arial, 13pt, Bold, warna `#38BDF8`)
- **Isi Teks**:
  `UI/UX Design: Figma, Design Systems, Responsive Web Layouts`
  `Creative Editing: Adobe Premiere Pro, Adobe Photoshop, Adobe Illustrator`
  `Methodologies: Agile, Scrum, Version Control`
- **Gaya Isi**: `Calibri`, Regular, 10.5pt, warna `#FFFFFF` & `#94A3B8`, Align Left, Valign Top.

## 4. Evaluasi Mandiri (Spec Self-Review)
- **Spec coverage**: Semua kelompok skill terpetakan rapi dalam 4 kartu yang mewakili keahlian penuh engineering & design.
- **Placeholder check**: Bebas dari "TODO" atau "TBD".
- **Type consistency**: Ukuran koordinat, font, dan warna konsisten dengan pedoman global desain.
