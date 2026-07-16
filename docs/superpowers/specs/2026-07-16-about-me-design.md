# Specifications: Slide 2 - About Me (Split Grid Layout)

Dokumen ini mendefinisikan spesifikasi desain visual dan konten untuk Slide 2 (About Me) portofolio I Made Ananda Ryan Viryavan.

## 1. Metadata Slide
- **Nomor Slide**: 2
- **Judul Slide**: About Me
- **Gaya**: Minimalist Modern / Dark Tech
- **Layout**: Split Grid Layout (Kiri: Teks & Info, Kanan: Foto Profil)
- **Aspek Rasio**: 16:9

## 2. Design Tokens
- **Background Color**: `#0B0F19` (Deep Slate Black)
- **Primary Text Color**: `#FFFFFF` (Pure White)
- **Secondary Text Color**: `#94A3B8` (Slate 400)
- **Accent Color**: `#38BDF8` (Sky Blue)
- **Border/Card Color**: `#111827` (Very Dark Gray)
- **Heading Font**: `Arial` (Sans-Serif, Bold)
- **Body Font**: `Calibri` (Sans-Serif, Regular)

## 3. Komposisi Tata Letak & Elemen Visual

```
+-------------------------------------------------------------+
|  ABOUT ME                                                   |
|                                                             |
|  [Paragraf Deskripsi Fokus Spasial & Web]    +-----------+  |
|  Saya adalah mahasiswa Ilmu Komputer...      |           |  |
|                                              |  [Foto]   |  |
|                                              |           |  |
|  [Sub-Info Pendidikan & Lokasi]              |           |  |
|  Bina Nusantara University (2023 - 2027)     +-----------+  |
|  Tangerang, Banten, Indonesia                               |
+-------------------------------------------------------------+
```

### A. Judul Kategori (Top-Left)
- **Teks**: `ABOUT ME`
- **Gaya**: `Arial`, Bold, Uppercase
- **Ukuran**: 24pt
- **Warna**: `#38BDF8`
- **Letak**: `x: 0.8`, `y: 0.8`, `w: 4.0`, `h: 0.5`

### B. Kolom Kiri: Paragraf Deskripsi
- **Teks**: 
  > Saya adalah mahasiswa Ilmu Komputer di Universitas Bina Nusantara yang berfokus pada pengembangan aplikasi web interaktif berbasis data spasial. Melalui proyek pemetaan real-time seperti waspadaGempa dan GeoWatch Indonesia, saya menggabungkan logika backend dengan integrasi API kebencanaan (BMKG, USGS, PVMBG) untuk menyajikan visualisasi data yang responsif, informatif, dan mudah diakses.
- **Gaya**: `Calibri`, Regular, Align Left
- **Ukuran**: 16pt
- **Warna**: `#FFFFFF`
- **Letak**: `x: 0.8`, `y: 1.8`, `w: 7.2`, `h: 3.2`

### C. Kolom Kiri: Sub-Info Pendidikan & Lokasi
- **Baris 1**: `Bina Nusantara University  •  Bachelor of Science in Computer Science (2023 - 2027)`
- **Baris 2**: `Tangerang, Banten, Indonesia`
- **Gaya**: `Calibri`, Regular, Align Left, Line spacing standard
- **Ukuran**: 12pt
- **Warna**: `#94A3B8`
- **Letak**: `x: 0.8`, `y: 5.2`, `w: 7.2`, `h: 0.8`

### D. Kolom Kanan: Bingkai Foto Profil (Placeholder)
- **Bentuk**: Rounded Rectangle (`roundRect`)
- **Isian (Fill)**: `#111827`
- **Garis Tepi (Line)**: `#38BDF8`, tebal 2pt
- **Letak**: `x: 8.8`, `y: 1.8`, `w: 3.8`, `h: 4.5`
- **Label Tengah**: `[ Foto Profil / Profile Photo ]` (Calibri, 12pt, `#94A3B8`, Align Center, Valign Middle)

## 4. Evaluasi Mandiri (Spec Self-Review)
- **Spec coverage**: Semua elemen "About Me" (Judul kategori, deskripsi, sub-info, dan foto) telah dipetakan lengkap.
- **Placeholder check**: Bebas dari "TODO" atau "TBD". Label placeholder foto profil didefinisikan secara transparan.
- **Type consistency**: Seluruh token warna dan ukuran koordinat konsisten dengan standard widescreen 16:9 (lebar total 13.33, tinggi total 7.5).
