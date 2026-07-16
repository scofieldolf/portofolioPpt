# PRD: Portfolio Deck (PPT) — Developer × Designer

**Versi:** 1.0
**Tujuan dokumen:** Dipakai sebagai instruksi/context buat Claude Code saat generate & edit file `.pptx`
**Status:** Draft — sesuaikan bagian [ISI DI SINI] sebelum dieksekusi

---

## 1. Overview

Portfolio digital dalam bentuk `.pptx` yang menampilkan kombinasi kemampuan **software development** dan **design/editing** (foto/video/grafis). Tujuannya bikin satu deck yang bisa dipakai buat melamar kerja, showcase ke klien freelance, atau dipresentasikan langsung.

**Asumsi:** target audiens campuran — recruiter teknis (developer role) dan orang yang menilai sisi visual/design. Kalau ternyata cuma fokus salah satu, struktur di bawah tinggal dipangkas.

---

## 2. Goals

| Goal | Kenapa penting |
|---|---|
| Menunjukkan technical skill secara konkret (bukan cuma list) | Recruiter developer mau lihat proof, bukan buzzword |
| Menunjukkan sensibilitas desain (layout, tipografi, warna) | Portfolio itu sendiri jadi bukti kemampuan desain kamu |
| Mudah di-scan dalam < 3 menit | Recruiter rata-rata skim, bukan baca detail |
| Reusable — gampang diupdate tiap ada project baru | Kamu masih kuliah, portfolio akan terus berubah |

**Non-goal:** bukan CV formal, bukan resume ATS-friendly (itu dokumen terpisah).

---

## 3. Target Audience

- Hiring manager / recruiter (tech & design-adjacent role)
- Klien freelance potensial
- (Opsional) dosen/panitia lomba kalau dipakai buat submission akademik

---

## 4. Struktur Konten (Slide-by-slide)

Total target: **10–12 slide**, rasio **16:9**.

| # | Slide | Isi | Catatan |
|---|---|---|---|
| 1 | Cover | Nama, role/tagline singkat, kontak ringkas | Tagline contoh: "CS Student — Building & Designing Digital Products" |
| 2 | About Me | 2-3 kalimat singkat + foto/ilustrasi | Jangan paragraf panjang |
| 3 | Skills & Tools | Technical (bahasa, framework, tools) + Design (Figma, Premiere, PS, dll) | Pisah jadi 2 kolom biar jelas dua sisi kamu |
| 4 | Project Overview | Grid 3-4 project dengan thumbnail + 1 baris deskripsi | Ini "index" — orang bisa lompat ke case study yang menarik |
| 5-7 | Case Study (2-3 project pilihan) | Problem → Process → Solution → Result (pakai angka/metric kalau ada) | 1 project = 1 slide, jangan digabung |
| 8 | Design Process / Cara Kerja | Gimana kamu connect logika programming dengan proses desain | Slide pembeda — jarang orang lain punya ini |
| 9 | (Opsional) Achievement/Testimoni | Sertifikat, lomba, feedback klien | Skip kalau belum ada, jangan dipaksakan |
| 10 | Contact / CTA | Email, LinkedIn, GitHub, portfolio link | Satu CTA jelas, jangan terlalu ramai |

### Proyek Case Study yang Dipilih:

1. **GeoWatch Indonesia (Interactive Volcano & Geothermal Dashboard)**
   - **Problem**: Portal resmi data kebencanaan MAGMA Indonesia (PVMBG ESDM) hanya menyediakan informasi aktivitas gunung api berupa tabel teks statis tanpa visualisasi spasial interaktif. Terdapat juga tantangan pembatasan akses scraper (*Cloudflare/Gateway block*).
   - **Process**: Membangun backend scraper tangguh menggunakan `Axios` dan `Cheerio` dengan *browser-like user agents* serta fungsi normalisasi teks berbasis Regex. Peta visual dibangun dengan `React-Leaflet` dan state manager `Zustand` & `SWR`.
   - **Solution & Result**: Platform monitoring visual dengan *Marker Map* dinamis berdasarkan status aktivitas (Awas, Siaga, Waspada, Normal). Menyediakan *Graceful Fallback* otomatis ke database statis jika portal eksternal ESDM mengalami *downtime*.

2. **Permata Valas Utama (FinTech Company Profile & Live Exchange Rates)**
   - **Problem**: Kebutuhan menghadirkan tabel dan chart tren kurs valuta asing secara interaktif sembari memfasilitasi tim non-teknis memperbarui konten promosi secara dinamis di bawah kepatuhan izin Bank Indonesia.
   - **Process**: Mengintegrasikan Headless CMS `Sanity.io` untuk dynamic content management. Mengembangkan diagram tren kurs interaktif dengan `Recharts`, kalkulator simulasi instan, pengiriman notifikasi via `Resend` API, serta pengujian ketat menggunakan `Jest` dan `Playwright`.
   - **Solution & Result**: Website FinTech yang aman, dinamis, dan teruji yang mematuhi standar legal KUPU Bank Indonesia. Tim marketing dapat mengubah konten secara mandiri tanpa menyentuh source code utama.

---

## 5. Design Guidelines

- **Gaya:** Minimalist modern, aksen tech/dark — clean, banyak white space, hierarki tipografi jelas
- **Palet warna:** 1 warna netral dominan (putih/abu gelap) + 1 warna aksen (pilih warna yang merepresentasikan personal brand kamu — contoh: biru/hijau untuk kesan tech, atau warna lain yang lebih personal)
- **Tipografi:** maksimal 2 font — 1 untuk heading (bold, sedikit karakter), 1 untuk body (netral, mudah dibaca)
- **Layout:** grid-based, konsisten margin tiap slide, jangan ada slide yang tiba-tiba beda struktur
- **Visual:** screenshot project harus real (bukan mockup polos), kalau bisa pakai device frame biar rapi
- **Motion/animasi:** tidak perlu — file akan sering di-share sebagai PDF/statis

---

## 6. Technical Requirements (buat Claude Code)

- Format akhir: `.pptx`, aspect ratio 16:9
- Dikerjakan pakai **pptx skill** Claude Code (workflow `html2pptx` untuk generate dari HTML/CSS agar visual presisi)
- Font & warna didefinisikan di awal sebagai "design token" biar konsisten di semua slide (hindari styling ad-hoc per slide)
- Asset (foto, screenshot, logo) disiapkan dulu di folder terpisah sebelum generate, supaya Claude Code tinggal reference path-nya

**Struktur folder yang disarankan:**
```
portfolio-project/
├── assets/
│   ├── photos/
│   ├── screenshots/
│   └── logos/
├── PRD_Portfolio_PPT.md   ← file ini
└── output/
    └── portfolio.pptx
```

---

## 7. Checklist Konten yang Perlu Disiapkan

- [ ] Foto profil (atau ilustrasi/avatar kalau nggak mau pakai foto asli)
- [ ] Daftar skill teknis (bahasa pemrograman, framework, tools)
- [ ] Daftar tools desain yang dikuasai
- [ ] 2-3 project untuk case study + screenshot masing-masing
- [ ] 3-4 project tambahan untuk grid overview
- [ ] Link kontak (email, LinkedIn, GitHub, dll)
- [ ] (Opsional) sertifikat/achievement/testimoni

---

## 8. Success Criteria

- Deck bisa dipahami tanpa penjelasan verbal (self-explanatory)
- Waktu baca/scan realistis: 2-4 menit
- Konsisten secara visual dari slide 1 sampai terakhir
- File size wajar untuk di-share via email (idealnya < 15MB)

---

## 9. Out of Scope (v1)

- Versi multi-bahasa
- Video/audio embedded
- Animasi transisi kompleks
- Versi cetak (print-ready) — fokus dulu ke digital/PDF export

---

## 10. Next Steps di Claude Code

1. Lengkapi bagian **[ISI DI SINI]** di section 4 dan checklist di section 7
2. Siapkan asset (foto, screenshot) di folder `assets/`
3. Buka Claude Code di folder project, lalu prompt sesuatu seperti:
   > "Baca PRD_Portfolio_PPT.md ini, lalu buatkan deck .pptx sesuai struktur dan design guideline di dalamnya. Assetnya ada di folder assets/."
4. Review hasil generate, minta revisi per-slide kalau ada yang kurang pas
5. Export final ke PDF buat dikirim ke recruiter/klien
