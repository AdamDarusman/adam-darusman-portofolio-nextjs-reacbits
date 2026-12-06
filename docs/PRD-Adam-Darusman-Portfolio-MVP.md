# PRD — Portofolio Interaktif Adam Darusman (Sesuai CV)

## 1. Ringkasan Produk & Tujuan
Menyesuaikan seluruh konten, identitas, pengalaman kerja, pendidikan, keahlian, dan pencapaian pada website portofolio **Adam Darusman** agar 100% akurat dan selaras dengan CV terbaru, dengan arsitektur **Next.js + TypeScript + GSAP/Lenis + React Bits** yang cepat (60fps) dan mendukung mode Dark/Light.

### Target Pengguna & Masalah
- **Recruiter / Hiring Manager & Klien**: Membutuhkan gambaran cepat dan kredibel mengenai pengalaman **3+ tahun** Adam Darusman di bidang **Frontend Web Development**, daftar proyek nyata, keahlian teknis terstruktur, serta cara menghubungi secara langsung.
- **Masalah yang Diselesaikan**: Portofolio sebelumnya masih menggunakan sebagian identitas dan data placeholder/pemilik lama. Pembaruan ini memastikan personal branding, metrik, pengalaman kerja, pendidikan, dan kontak sepenuhnya mencerminkan profil **Adam Darusman**.

---

## 2. Profil & Konten Utama (Sumber: CV Adam Darusman)

### A. Identitas & Kontak
- **Nama Lengkap**: Adam Darusman
- **Peran Utama**: Web Development — Frontend (`Frontend Developer`, `Vue.js & Next.js Specialist`, `UI/UX Focused Engineer`, `Interactive Web Developer`)
- **Lokasi**: Bojonggede, Jawa Barat, Indonesia
- **Ringkasan Profesional**: Frontend Developer dengan pengalaman **3+ tahun** membangun dan memelihara aplikasi web menggunakan **Vue.js, Next.js, React.js, Laravel, Angular, dan PHP**, berfokus pada antarmuka responsif, performa tinggi, UI/UX, serta standar web modern.
- **Kontak**:
  - Email: `adam.darusman777@gmail.com`
  - Telepon / WhatsApp: `081401653101`
  - LinkedIn: *(tautan URL lengkap perlu dikonfirmasi)*

### B. Metrik Highlights
- **3+ Yrs** — Pengalaman Frontend Web Development
- **3 Roles** — PT Solu Filantropi Teknologi & PT Matra Hillindo Teknologi
- **1st Place** — Juara 1 Crowd IT 2025 (Kategori Mahasiswa)
- **13+ Tech** — Stack Frontend, Backend & Tools

### C. Pengalaman Kerja & Pendidikan (Timeline)
1. **Frontend Developer (Contract)** — *PT Solu Filantropi Teknologi* (`07/2024 – Present`)
   - Mengembangkan & mengkustomisasi aplikasi web dengan **PHP, Vue.js, Docker**, serta **MySQL/PostgreSQL**.
   - Mengusulkan konsep UI/UX, rekomendasi teknologi, animasi interaktif, serta QA/debugging.
2. **Frontend Developer (Internship)** — *PT Solu Filantropi Teknologi* (`02/2024 – 06/2024`)
   - Membangun & merawat aplikasi web menggunakan **Vue.js & Laravel**, penyempurnaan komponen UI, responsivitas multi-perangkat, dan *bug fixing*.
3. **Frontend Developer (Internship)** — *PT Matra Hillindo Teknologi* (`02/2023 – 12/2023`)
   - Mengembangkan aplikasi web dengan **Laravel, Next.js, Angular, JavaScript, dan Tailwind CSS**.
   - Menjalankan dukungan teknis *on-site* 3 bulan, instalasi sistem, *troubleshooting*, serta pelatihan pengguna (*user training*).
4. **S1 Teknik Informatika (Informatics Engineering)** — *Universitas Pamulang* (`07/2024 – Present`)
   - **Juara 1 (1st Place Winner) – Crowd IT 2025 (Student Category)**.
   - Merancang prototipe aplikasi mobile **EcoBuddy** menggunakan metodologi *Design Thinking*.

### D. Keahlian Teknis (Tech Stack & Tingkat Kemahiran)
- **Expert**: Vue.js, Next.js, React.js, Angular, TypeScript, JavaScript, Tailwind CSS, Node.js
- **Advanced**: Laravel
- **Intermediate**: PHP
- **Basic / Supporting**: MySQL, PostgreSQL, Docker, Figma

### E. Proyek & Studi Kasus (Work Section)
- Mempertahankan proyek web produksi terkait PT Solu Filantropi Teknologi (**GRACIA**, **G4S Smartpatrol**, **SIJEMPOL**) yang relevan dengan pengalaman kerja di CV.
- Menambahkan **EcoBuddy** (prototipe aplikasi mobile, *1st Place Winner – Crowd IT 2025*) ke dalam daftar studi kasus / highlights.
- *(Proyek lama yang bukan milik Adam Darusman akan disaring/dihapus sesuai konfirmasi).*

---

## 3. Ruang Lingkup MVP (Content & Feature Alignment)

### Must Have
- **Hero & Identity Update**: Nama **Adam Darusman**, lokasi **Bojonggede, Jawa Barat**, bio 3+ tahun pengalaman, rotasi peran Frontend/UI/UX, dan kontak email `adam.darusman777@gmail.com`.
- **Highlights & 3D Lanyard**: Metrik terbaru (`3+ Yrs`, `1st Place Crowd IT 2025`, dll.), narasi sesuai CV, serta 3D Lanyard.
- **Featured Work + Case Study Modal**: Menampilkan proyek **GRACIA**, **G4S Smartpatrol**, **SIJEMPOL**, dan **EcoBuddy** dengan deskripsi peran frontend/UI/UX dan modal detail.
- **Tech Stack Section**: Pengelompokan 13+ skill dari CV lengkap dengan badge level (*Expert*, *Advanced*, *Intermediate*, *Basic*) dan filter kategori.
- **Experience & Education Timeline**: Menampilkan 3 pengalaman kerja + pendidikan Universitas Pamulang + pencapaian Crowd IT 2025 dengan filter *All / Work / Education*.
- **Contact & Resume Section**: Email `adam.darusman777@gmail.com`, nomor `081401653101`, tombol salin email/kontak, serta modal/unduh CV.

### Out of Scope (Untuk Fase Ini)
- Pembuatan backend CMS atau login admin.
- Pengubahan arsitektur animasi inti (tetap menggunakan GSAP + Lenis + lazy React Bits dari Fase 1).

---

## 4. Batasan & Failure States
- **Data yang Belum Lengkap di CV**: Tautan URL spesifik untuk **LinkedIn** dan **GitHub** pribadi Adam Darusman belum tercantum dalam teks PDF CV, sehingga tautan eksternal tidak boleh diarahkan ke akun orang lain (*fallback* ke tombol copy/placeholder sampai URL diberikan).
- **Aset Gambar Proyek Baru**: Untuk proyek **EcoBuddy** (yang belum memiliki gambar di `public/assets/projects/`), UI harus menyediakan fallback visual tipografi/gradien yang rapi jika gambar belum tersedia.

---

## 5. Kriteria Penerimaan (Acceptance Criteria)
1. Tidak ada lagi nama, email, atau biografi milik pemilik portofolio sebelumnya (`Dhani` / `dhanikusuma256@gmail.com`) di halaman aktif.
2. Seluruh pengalaman kerja (PT Solu Filantropi Teknologi Contract & Internship, PT Matra Hillindo Teknologi), pendidikan (Universitas Pamulang), prestasi (Juara 1 Crowd IT 2025 - EcoBuddy), dan 13 skill dari CV tampil akurat dengan level kemahirannya.
3. Build produksi (`npx tsc --noEmit` dan `npm run build`) lulus tanpa error.

---

## Handoff Context
- App: Portofolio Interaktif Adam Darusman
- Known User Level: Frontend Developer (3+ years experience: Vue, Next.js, React, Angular, Laravel, PHP)
- Platform: Web (Desktop & Mobile responsive)
- Budget: Self-hosted / Open-source
- Timeline: Content & Phase 2 Sections Implementation
- Mode: CV Content Alignment + Phase 2 UI Build
- Constraints: Strictly match factual data from uploaded CV PDF; do not invent LinkedIn/GitHub URLs not present in CV; keep 60fps GSAP + Lenis architecture
- Decisions: Use Adam Darusman's CV data (`adam.darusman777@gmail.com`, `081401653101`, Bojonggede, PT Solu Filantropi Teknologi, PT Matra Hillindo Teknologi, Universitas Pamulang, Crowd IT 2025 / EcoBuddy, 13 skills with proficiency levels)
- Source Files: Uploaded CV PDF (2 pages), `src/data/profile.ts`, `src/data/projects.ts`, `src/components/sections/HighlightsSection.tsx`
- Open Questions: (1) Apa URL lengkap LinkedIn dan GitHub Anda? (2) Apakah proyek lama selain GRACIA, G4S Smartpatrol, dan SIJEMPOL (seperti HRIS Java, TikTok Downloader, LelanginAja, Pinkcash) ingin dihapus seluruhnya dan diganti dengan EcoBuddy + proyek Anda lainnya?

---

```json
{
  "schemaVersion": 1,
  "documentType": "prd",
  "appName": "Adam Darusman Portfolio",
  "oneLiner": "Interactive Frontend Developer portfolio tailored to Adam Darusman's 3+ years of experience, skills, education, and achievements.",
  "targetUsers": "Tech recruiters, engineering managers, and web development clients",
  "phase": "Foundation",
  "mustHave": [
    "CV-aligned Hero and Profile with Adam Darusman identity and contact details",
    "Updated Highlights metrics including 3+ years experience and Crowd IT 2025 1st Place",
    "Experience and Education Timeline matching PT Solu Filantropi Teknologi, PT Matra Hillindo Teknologi, and Universitas Pamulang",
    "Tech Stack grid with proficiency levels (Expert, Advanced, Intermediate, Basic)",
    "Featured Work section including GRACIA, G4S Smartpatrol, SIJEMPOL, and EcoBuddy",
    "Contact section with email, phone, and CV access"
  ],
  "niceToHave": [
    "Interactive Case Study detail modal with multi-image gallery",
    "Downloadable PDF Resume preview modal",
    "Certificate showcase section"
  ],
  "notInMvp": [
    "Admin CMS dashboard",
    "User authentication or backend database"
  ],
  "successMetrics": [
    "100% removal of previous owner identity and placeholder contacts",
    "All 3 work experiences, education, Crowd IT 2025 achievement, and 13 CV skills displayed accurately",
    "Clean TypeScript check and Next.js production build"
  ]
}
```
