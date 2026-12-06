# Technical Design — DKWP Portfolio v2 (MVP)

Dokumen ini menjabarkan arsitektur teknis untuk membangun ulang website portofolio **DKWP Portfolio v2** berdasarkan [PRD-Portfolio-Revamp-MVP.md](file:///d:/portofolio/Portofolio-NextJS-ReactBits/docs/PRD-Portfolio-Revamp-MVP.md), dengan fokus utama pada **performa tinggi (60fps, bundle ramping)**, **animasi GSAP + Lenis yang terpadu**, dan **arsitektur modular**.

---

## 1. Arsitektur & Pemisahan Batas (Component Boundaries)

Berbeda dengan implementasi lama (`app/page.tsx` 1.556 baris dengan `"use client"` di root), arsitektur baru memisahkan **Server Components**, **Client Islands**, **Lazy 3D Islands**, dan **Data Layer**:

```text
app/
├── layout.tsx                  # Server: Fonts (next/font), Theme init script, SmoothScrollProvider
├── page.tsx                    # Server: Menyusun section halaman (< 120 baris)
├── globals.css                 # Tailwind + CSS Variables (Dark/Light tokens)
src/
├── data/                       # Typed static data (zero runtime fetch)
│   ├── projects.ts             # GRACIA, G4S Smartpatrol, SIJEMPOL, dll.
│   ├── techStack.ts            # Kategori & relasi ke projectId
│   ├── expertise.ts            # Accordion 01–04
│   ├── timeline.ts             # Education, Experience, Community
│   ├── events.ts               # Events & milestones gallery (Phase 2 / Nice-to-have)
│   └── certificates.ts         # Verified credentials (Phase 2 / Nice-to-have)
├── context/
│   └── PortfolioContext.tsx    # Client: Active modal state, theme state, Lenis instance ref
├── components/
│   ├── layout/
│   │   ├── Preloader.tsx       # Client: Kinetic preloader (000–100 + word rotation)
│   │   ├── FloatingNav.tsx     # Client: Floating pill navbar + Dark/Light toggle
│   │   └── Footer.tsx          # Client: CTA + 3D/Tilt Holographic Pass trigger
│   ├── sections/
│   │   ├── HeroSection.tsx     # Client: Editorial heading, rotating role, 3D-tilt portrait
│   │   ├── WorkSection.tsx     # Client: Featured case studies grid + filter
│   │   ├── TechStackSection.tsx# Client: Marquee + category tabs + click-to-inspect
│   │   ├── ExpertiseSection.tsx# Client: Interactive accordion 01–04
│   │   ├── HighlightsSection.tsx# Client: Metrics + "Crafting systems" + Lazy 3D Lanyard
│   │   └── TimelineSection.tsx # Client: Filterable career & education list
│   ├── modals/
│   │   ├── ModalShell.tsx      # Shared accessible modal (Esc close, Lenis pause, GSAP enter/exit)
│   │   ├── CaseStudyModal.tsx  # Multi-image gallery switcher, tech stack, Live/GitHub links
│   │   ├── TechDetailModal.tsx # Verified projects using selected tech
│   │   ├── ResumeModal.tsx     # CV preview + PDF download
│   │   └── ContactModal.tsx    # Starfield 2D canvas + form + one-click copy email
│   ├── canvas/
│   │   └── DotMatrixCanvas.tsx # Lightweight HTML5 2D Canvas (pauses when offscreen)
│   └── three/
│       └── LanyardCanvas.tsx   # Lazy-loaded Three.js + Rapier via next/dynamic (ssr: false)
```

---

## 2. Sistem Desain & Theme Engine (Dark / Light Mode)

- **CSS Variables di `globals.css`**:
  - Variabel semantik: `--bg-primary`, `--bg-surface`, `--bg-elevated`, `--text-primary`, `--text-secondary`, `--border-subtle`, `--accent-primary`.
  - Di-mapping ke `tailwind.config.ts` sehingga komponen cukup menulis `bg-surface text-primary border-subtle`.
- **Zero-FOUC Theme Switching**:
  - Inline script kecil di `app/layout.tsx` membaca `localStorage.getItem("theme")` (default `"dark"`) sebelum hydration agar tidak ada kedipan layar putih/gelap saat reload.
  - Toggle tema hanya mengubah atribut `data-theme="light" | "dark"` pada `<html>`, sehingga **tidak memicu re-render massal** pada komponen React/GSAP.
- **Tipografi Editorial**:
  - `next/font/google` / `next/font/local`: **Geist Sans** (UI/Body), **Geist Mono** (label teknis, counter, metadata), dan **Instrument Serif** (italic display untuk preloader & aksen judul editorial seperti di video referensi).

---

## 3. Arsitektur Motion & Smooth Scroll (Unified GSAP + Lenis)

- **Satu Engine Tunggal**: Menghapus `@react-spring/web`, `framer-motion`, dan `ogl` (`LiquidEther`). Semua animasi dikelola oleh **GSAP + ScrollTrigger + Lenis**.
- **Sinkronisasi Lenis ↔ GSAP**:
  - `SmoothScrollProvider` menginisialisasi `Lenis` dan menyambungkannya ke `gsap.ticker` serta `ScrollTrigger.update()`.
  - Saat modal terbuka (`ModalShell`), `lenis.stop()` dipanggil untuk mengunci scroll latar belakang; saat modal ditutup, `lenis.start()` dipanggil kembali.
- **GPU-Only Properties & Reduced Motion**:
  - Semua animasi scroll hanya memanipulasi `transform` (`x`, `y`, `scale`, `rotate`) dan `opacity` (menghindari animasi `width`, `height`, `top`, `left`).
  - Membungkus animasi scroll dengan `gsap.matchMedia()` untuk menghormati `(prefers-reduced-motion: reduce)`.
- **Preloader Non-Blocking**:
  - SSR tetap merender konten Hero di DOM untuk SEO dan FCP cepat; `Preloader` tampil sebagai overlay `fixed inset-0 z-50` yang otomatis menjalankan timeline GSAP (`000 → 100`) dan unmount setelah selesai.

---

## 4. Strategi Canvas 2D & 3D (Performance Guardrails)

| Efek Visual | Teknologi | Optimasi Performa |
| :--- | :--- | :--- |
| **Dot-Matrix Hero & Starfield Contact** | **HTML5 2D Canvas** | Jauh lebih ringan daripada WebGL shader penuh; otomatis menghentikan `requestAnimationFrame` via `IntersectionObserver` saat section di luar viewport. |
| **3D Interactive Lanyard** | **Three.js + `@react-three/fiber` + `@react-three/rapier`** | Di-load dengan `next/dynamic(() => import(...), { ssr: false })`. Dibungkus `ErrorBoundary` + deteksi dukungan WebGL. |
| **Fallback Perangkat Lemah / No-WebGL** | **CSS 3D Perspective Tilt Card** | Jika WebGL gagal atau `prefers-reduced-motion` aktif, `LanyardCanvas` otomatis jatuh ke kartu gambar 2D dengan efek *pointer tilt* ringan. |
| **Optimasi Gambar** | **`next/image`** | Menggunakan format WebP/AVIF otomatis, `sizes` responsif, dan `priority` hanya pada gambar Hero. |

---

## 5. Kontrak Data & Integrasi

Semua data disimpan sebagai modul TypeScript ter-type di `src/data/` tanpa backend eksternal:
- **`Project` (`src/data/projects.ts`)**: `id`, `slug`, `title`, `category`, `summary`, `problem`, `solution`, `role`, `tech[]`, `images[]` (untuk galeri modal), `liveUrl?`, `githubUrl?`, `featured: boolean`. Data proyek aktual (**GRACIA**, **G4S Smartpatrol**, **SIJEMPOL**, dll.) dipindahkan langsung ke sini.
- **`TechItem` (`src/data/techStack.ts`)**: `id`, `name`, `category` (`Core` | `Frontend` | `Backend` | `Tools`), `iconKey`, `description`. Relasi proyek dihitung dinamis dengan mencocokkan `project.tech` sehingga tidak ada duplikasi data.
- **Form Kontak (`ContactModal`)**: Menggunakan **Client-side validation + Web3Forms / Formspree / `mailto:` fallback** (tanpa perlu membangun backend API atau database sendiri, sesuai batasan *zero paid infrastructure*). Jika pengiriman gagal, UI menampilkan tombol *one-click copy email*.

---

## 6. Tradeoffs Utama

1. **Next.js App Router (Server + Client Islands) vs Astro**:
   - *Pilihan*: **Next.js App Router**.
   - *Alasan*: Aplikasi memiliki banyak modal interaktif yang berbagi state global (`CaseStudyModal`, `TechDetailModal`, `ResumeModal`, `ContactModal`) serta transisi antar-section yang dikelola satu *context* Lenis/GSAP. Next.js menjaga transisi tersebut mulus sambil tetap memisahkan data & layout ke Server Components.
2. **Menghapus `framer-motion` & `@react-spring/web` sepenuhnya**:
   - *Tradeoff*: Penulisan animasi modal dan accordion menggunakan GSAP `useGSAP()` alih-alih `<AnimatePresence>`, namun menghemat ~50KB+ gzipped JS dan menghilangkan konflik *frame loop*.
3. **2D Canvas vs WebGL Shader (`LiquidEther`)**:
   - *Tradeoff*: Efek latar Hero menggunakan *dot-matrix/grid* interaktif berbasis 2D Canvas (seperti di video referensi) alih-alih simulasi fluida WebGL terus-menerus, sehingga penggunaan GPU turun drastis di laptop/mobile tanpa mengorbankan estetika.

---

## 7. Rencana Verifikasi (Verification Plan)

Setiap fase implementasi diverifikasi secara lokal sebelum dianggap selesai:
1. **Typecheck & Lint**: `npx tsc --noEmit` dan `npm run lint` harus lulus tanpa error.
2. **Production Build**: `npm run build` harus sukses tanpa error Webpack/Three.js SSR.
3. **Browser & Visual Check**:
   - Uji Dark/Light mode toggle, Preloader, FloatingNav, semua modal (`Esc` + scroll lock), dan filter Tech Stack.
   - Uji fallback 2D Lanyard (saat WebGL dimatikan/lambat) dan `prefers-reduced-motion`.
   - Uji Lighthouse pada `npm run start` (target Desktop >= 90, Mobile >= 80, CLS < 0.1).

---

## Handoff Context
- App: DKWP Portfolio v2
- Known User Level: Developer / Portfolio Owner (familiar with Next.js, Vue, Tailwind, GSAP)
- Platform: Web (Desktop & Mobile responsive)
- Budget: Open-source / Self-hosted (Zero paid backend/database)
- Timeline: Phased MVP (Phase 1: Core Architecture + Preloader + Hero + Work + TechStack + Expertise + Highlights/Lanyard + Contact; Phase 2: Events Gallery, Certificates, Testimonials, 3D Pass)
- Mode: Rebuild from scratch (clean modular structure, preserving actual project data)
- Constraints: Single unified motion stack (GSAP + ScrollTrigger + Lenis), lazy-loaded Three.js with 2D fallback, CSS Variables for Dark/Light theme, no monolithic page files
- Decisions: Next.js App Router + TypeScript + Tailwind CSS + GSAP/Lenis + 2D Canvas + lazy Three.js; drop `@react-spring/web`, `framer-motion`, and `ogl`
- Source Files: `docs/PRD-Portfolio-Revamp-MVP.md`, `package.json`, `tailwind.config.ts`, `next.config.mjs`
- Open Questions: Apakah Anda ingin langsung mulai implementasi Fase 1 (membersihkan dependencies & membangun pondasi arsitektur baru di proyek ini atau di folder/branch baru)?

---

```json
{
  "schemaVersion": 1,
  "documentType": "techdesign",
  "appName": "DKWP Portfolio v2",
  "stack": {
    "frontend": "Next.js 14 (App Router) + React 18 + TypeScript",
    "backend": "Static / Client-side (optional Formspree/Web3Forms endpoint)",
    "styling": "Tailwind CSS + CSS Variables (Dark/Light)",
    "deployment": "Vercel / Self-hosted Node"
  },
  "commands": {
    "setup": "npm install",
    "dev": "npm run dev",
    "test": "",
    "typecheck": "npx tsc --noEmit",
    "lint": "npm run lint",
    "build": "npm run build"
  },
  "aiScope": "none"
}
```
