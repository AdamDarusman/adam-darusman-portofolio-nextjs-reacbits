# PRD — Interactive Developer Portfolio (Next-Gen Rebuild)

## 1. Ringkasan Eksekutif & Tujuan Produk
Membangun ulang website portofolio **DKWP** dari awal dengan standar kualitas visual dan interaktivitas setara referensi video (editorial typography, preloader kinetik, studi kasus interaktif, galeri event, sertifikat terverifikasi, *3D holographic lanyard/pass*, dan mode Dark/Light), namun dengan **arsitektur yang jauh lebih ringan, cepat, dan terstruktur** dibanding implementasi saat ini.

### Masalah pada Codebase Saat Ini (`Portofolio-NextJS-ReactBits`)
Berdasarkan analisis langsung terhadap proyek saat ini:
1. **Monolitik Client Bundle**: Seluruh halaman (`app/page.tsx`, 1.556 baris) memakai `"use client"` di root, sehingga seluruh data, section, dan modal dimuat sekaligus dalam satu bundle JS.
2. **Redundansi Engine Animasi (4 Library Sekaligus)**: `package.json` memuat `gsap`, `framer-motion`, `@react-spring/web`, dan `lenis` secara bersamaan, memicu ukuran bundle besar dan kompetisi `requestAnimationFrame`.
3. **Beban WebGL / Physics Tanpa Lazy-Loading**: `LiquidEther` (`ogl`) dan `Lanyard` (`three` + `@react-three/rapier` WASM) berjalan tanpa pemisahan *dynamic import* atau *visibility pause* saat di luar viewport.
4. **Data & UI Tercampur**: Data proyek (GRACIA, G4S Smartpatrol, SIJEMPOL, dll.), pengalaman, dan sertifikat masih hardcoded di dalam komponen halaman.

---

## 2. Target Pengguna & Masalah yang Diselesaikan
- **Target Pengguna Utama**:
  1. **Recruiter / HR / Engineering Manager**: Ingin melihat profil, tech stack terverifikasi, pengalaman, dan CV/Resume dalam hitungan detik tanpa lag.
  2. **Calon Klien / Partner Bisnis**: Ingin menilai kualitas *craftsmanship* UI/UX, melihat studi kasus nyata (GRACIA, G4S Smartpatrol, SIJEMPOL), dan menghubungi pemilik portofolio dengan mudah.
- **Masalah yang Diselesaikan**: Pengunjung sering meninggalkan portofolio interaktif yang lambat/patah-patah (*janky*) di perangkat menengah atau mobile; sebaliknya, portofolio yang terlalu statis gagal menunjukkan kemampuan *frontend/motion engineering*.

---

## 3. Rekomendasi Bahasa Pemrograman & Tech Stack (Performa + Animasi)
| Layer | Pilihan Utama | Alasan Performa & Animasi |
| :--- | :--- | :--- |
| **Bahasa** | **TypeScript (Strict)** | Type-safety untuk data proyek, modal, dan state kompleks dengan *zero runtime overhead*. |
| **Framework** | **Next.js (App Router) + React** | Mendukung **Server Components** untuk konten statis/SEO dan `next/dynamic` (`ssr: false`) untuk memuat komponen 3D/WebGL hanya saat dibutuhkan. *(Alternatif ultra-ringan: Astro + React Islands).* |
| **Styling & Tema** | **Tailwind CSS + CSS Variables** | Rendering cepat, bundle CSS minimal, dan pergantian **Dark/Light Mode** instan tanpa re-render React berat. |
| **Motion Engine** | **GSAP + ScrollTrigger + Lenis** | Satu engine tunggal yang terpadu untuk timeline preloader, scroll-reveal bolak-balik, marquee, dan *smooth momentum scroll* pada properti GPU (`transform`, `opacity`). Menghapus `@react-spring/web` dan meminimalkan `framer-motion`. |
| **Efek Latar & Partikel** | **HTML5 2D Canvas** | Jauh lebih hemat GPU dibanding WebGL penuh untuk efek dot-matrix hero, *particle rain* di galeri, dan *starfield* di modal kontak. |
| **Elemen 3D** | **Three.js (`@react-three/fiber` + `@react-three/drei`)** | Khusus untuk **3D Interactive Lanyard** dan **Holographic Pass**, dimuat secara *lazy* dan otomatis di-pause (`frameloop="demand"` / `IntersectionObserver`) saat tidak terlihat di layar. |

---

## 4. Alur Pengguna Utama (Core User Journey)
1. **Entry & Preloader (0–2.5s)**: Pengunjung disambut preloader gelap minimalis dengan rotasi kata editorial (*Design → Create → Inspire*), counter `000–100`, dan garis progres. Transisi masuk halus ke Hero (dengan opsi *skip* atau otomatis lanjut begitu aset kritis siap).
2. **Hero & Navigasi Cepat**: Pengunjung melihat nama, peran yang berotasi (*Full-Stack Developer*, *UI/UX Designer*, dll.), kartu potret interaktif 3D-tilt, serta navbar *floating pill* di atas + toggle Dark/Light mode.
3. **Eksplorasi Karya (Featured Case Studies)**: Pengunjung memfilter atau mengklik kartu proyek (GRACIA, G4S Smartpatrol, SIJEMPOL, dll.) untuk membuka **Case Study Modal** berisi galeri multi-gambar, ringkasan masalah-solusi, tech stack, serta tautan Live Demo & GitHub.
4. **Validasi Skill & Pengalaman**: Pengunjung menelusuri **Tech Stack Marquee & Filter** (klik teknologi untuk melihat proyek terkait), **Expertise Accordion** (`01`–`04`), **Highlights & 3D Lanyard + Resume Modal**, serta **Timeline Pendidikan/Karier**.
5. **Bukti Sosial & Kredensial**: Pengunjung menjelajahi **Events & Milestones Gallery**, **Verified Certificates** (dengan filter kategori & lightbox preview), serta **Testimonials**.
6. **Konversi / Kontak**: Di bagian footer, pengunjung berinteraksi dengan **3D Holographic Pass** dan menekan CTA untuk membuka **Contact Modal** atau menyalin email langsung.

---

## 5. Ruang Lingkup MVP (MVP Scope)

### Must Have (Wajib Ada di MVP)
- **Arsitektur Modular**: Pemisahan data (`src/data/projects.ts`, `techStack.ts`, `timeline.ts`, `certificates.ts`, `events.ts`) dari komponen UI.
- **Kinetic Preloader**: Counter `000–100`, rotasi kata kunci, dan transisi GSAP menuju Hero.
- **Floating Pill Navbar + Theme Toggle**: Navigasi *smooth scroll* ke setiap section + dukungan **Dark & Light Mode** berbasis CSS Variables.
- **Hero Section**: Editorial typography, rotating role text, interactive tilt portrait card, dan CTA utama.
- **Featured Case Studies + Detail Modal**: Grid proyek (mempertahankan data proyek aktual: GRACIA, G4S Smartpatrol, SIJEMPOL, dll.) dengan modal detail & galeri gambar.
- **Interactive Tech Stack**: Marquee ikon + tab filter kategori + modal daftar proyek per teknologi.
- **Expertise Accordion (`01`–`04`)**: Daftar keahlian interaktif dengan highlight preview saat hover/klik.
- **About / Highlights + 3D Lanyard + Resume Modal**: Kartu metrik ringkas, komponen 3D Lanyard yang di-*lazy load*, dan modal pratinjau/unduh CV.
- **Contact CTA & Modal**: Form/tautan kontak interaktif dengan efek *starfield* ringan dan tombol salin email.
- **Reduced Motion & Mobile Responsiveness**: Dukungan `prefers-reduced-motion` dan layout responsif penuh (mobile–desktop).

### Nice to Have (Tahap Lanjutan / Opsional di MVP)
- **Events & Milestones Floating Gallery** dengan modal detail acara.
- **Verified Certificates Grid** dengan filter penerbit/kategori dan lightbox modal.
- **Testimonials Interactive Folder/Card Switcher** + kinetic marquee `"BUILDING THE FUTURE"`.
- **3D Holographic Footer Pass** yang bereaksi terhadap posisi kursor.

### Out of Scope (Tidak Termasuk di MVP)
- CMS / Admin Dashboard untuk mengedit proyek secara online (data dikelola via file TypeScript/JSON terstruktur di repo).
- Sistem autentikasi user / login pengunjung.
- Backend database khusus untuk analitik atau komentar blog.
- Integrasi multi-bahasa otomatis (i18n penuh) pada fase awal.

---

## 6. Batasan, Risiko & Failure States
- **Fallback WebGL / Low-Power Device**: Jika browser tidak mendukung WebGL atau perangkat lemah, komponen 3D Lanyard harus otomatis menampilkan fallback kartu gambar 2D interaktif (tilt CSS) tanpa error/layar kosong.
- **Aset Gambar / Model Gagal Muat**: Setiap gambar proyek, sertifikat, dan foto event harus memiliki fallback placeholder yang rapi dan tidak merusak layout modal.
- **Kegagalan Pengiriman Pesan Kontak**: Jika form kontak gagal mengirim, tampilkan pesan error yang jelas beserta tombol fallback *one-click copy email* atau `mailto:`.
- **Scroll Lock & Modal Accessibility**: Saat modal terbuka, smooth scroll Lenis harus di-pause (`lenis.stop()`) dan tombol `Escape` harus menutup modal dengan bersih.

---

## 7. Kriteria Penerimaan yang Terukur (Observable Acceptance Criteria)
1. **Performa & Frame Rate**:
   - Lighthouse Performance Score **>= 90** (Desktop) dan **>= 80** (Mobile) pada build produksi (`next build`).
   - Animasi scroll dan transisi modal berjalan stabil pada **60fps** tanpa *layout shift* besar (CLS **< 0.1**).
2. **Kebersihan Arsitektur**:
   - Tidak ada file halaman utama > 300 baris; setiap section dipisah menjadi komponen mandiri.
   - Hanya menggunakan **1 engine animasi utama (GSAP + Lenis)**; tidak ada `@react-spring/web` atau duplikasi library animasi.
   - Komponen 3D (`Lanyard`) dimuat via `next/dynamic` (`ssr: false`) sehingga tidak memblokir *First Contentful Paint* (FCP).
3. **Fungsionalitas Inti**:
   - Preloader tampil saat awal masuk dan transisi ke Hero tanpa menghalangi scroll setelah selesai.
   - Dark/Light toggle mengubah seluruh tema halaman secara konsisten.
   - Semua proyek aktual (GRACIA, G4S Smartpatrol, SIJEMPOL, dll.) tampil dengan tautan GitHub & Live Demo yang valid di Case Study Modal.
   - Navigasi keyboard (`Tab`, `Escape` pada modal) berfungsi penuh.

---

## Handoff Context
- App: DKWP Interactive Developer Portfolio (Next-Gen Rebuild)
- Known User Level: Developer / Portfolio Owner (familiar with Next.js, Vue, Tailwind, GSAP)
- Platform: Web (Desktop & Mobile responsive)
- Budget: Open-source / Self-hosted (Zero paid third-party SaaS dependency required)
- Timeline: Phased MVP (Core Architecture + Hero/Work/Stack first, then Gallery/Certificates/3D Pass)
- Mode: Rebuild from scratch (preserving existing actual project data such as GRACIA, G4S Smartpatrol, SIJEMPOL)
- Constraints: High animation smoothness (60fps), single unified animation stack (GSAP + ScrollTrigger + Lenis), lazy-loaded 3D/WebGL with 2D fallback, strict modular file structure
- Decisions: Use Next.js (App Router) + TypeScript + Tailwind CSS + CSS Variables + GSAP/Lenis + lazy Three.js; drop `@react-spring/web` and avoid monolithic `page.tsx`
- Source Files: `d:\portofolio\Portofolio-NextJS-ReactBits\package.json`, `d:\portofolio\Portofolio-NextJS-ReactBits\app\page.tsx`, reference video `WhatsApp_Video_2026-12-06_at_09.00.23.mp4`
- Open Questions: Apakah ingin langsung masuk ke tahap Technical Design (`vibe-techdesign`) dan mulai membangun dari repo baru/clean branch, serta apakah seluruh section opsional (Events Gallery, Certificates, Testimonials) ingin dimasukkan di fase 1 atau bertahap?

---

```json
{
  "schemaVersion": 1,
  "documentType": "prd",
  "appName": "DKWP Portfolio v2",
  "oneLiner": "High-performance interactive developer portfolio with unified GSAP/Lenis motion, case study modals, and lazy-loaded 3D elements.",
  "targetUsers": "Tech recruiters, engineering managers, and potential freelance/project clients",
  "phase": "Foundation",
  "mustHave": [
    "Modular Next.js + TypeScript architecture with separated data layer",
    "Kinetic preloader with smooth GSAP reveal",
    "Floating pill navbar with Dark/Light mode toggle",
    "Hero section with interactive tilt portrait card",
    "Featured case studies grid and multi-image detail modal",
    "Filterable tech stack marquee and project verification modal",
    "Interactive expertise accordion and highlights with lazy-loaded 3D Lanyard",
    "Resume modal viewer and interactive contact modal"
  ],
  "niceToHave": [
    "Events and milestones floating photo gallery",
    "Verified certificates filterable grid with lightbox",
    "Testimonials folder card switcher and kinetic marquee",
    "Interactive 3D holographic footer pass"
  ],
  "notInMvp": [
    "Online CMS or admin dashboard",
    "User authentication or visitor accounts",
    "Custom backend analytics database"
  ],
  "successMetrics": [
    "Lighthouse Performance >= 90 Desktop and >= 80 Mobile",
    "CLS < 0.1 and 60fps scroll/modal animations",
    "Single unified motion stack without redundant animation libraries"
  ]
}
```
