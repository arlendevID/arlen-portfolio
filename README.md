# ARLEN.DEV — Personal Developer Portfolio

Website portfolio profesional **Arlen Prima Dinova** (Fullstack Developer), dibangun menggunakan React.js, Vite, Tailwind CSS, Motion, dan Lucide React dengan pendekatan desain editorial dark-hybrid.

- **Live Website:** [https://arlen-portfolio.vercel.app/](https://arlen-portfolio.vercel.app/)
- **Repository:** [https://github.com/arlendevID/arlen-portfolio](https://github.com/arlendevID/arlen-portfolio)

## Menjalankan Proyek

1. Pasang dependensi:
   ```bash
   npm install
   ```
2. Jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```
3. Bangun versi produksi:
   ```bash
   npm run build
   ```
4. Pratinjau hasil build produksi:
   ```bash
   npm run preview
   ```

## Struktur Aset Lokal

- **Social Sharing Cover (Open Graph & Twitter):** `public/images/og-cover.png` (`1200 x 630`, berbasis logo `public/favicon.svg`)
- **Favicon & App Icons:** `public/favicon.svg`, `public/favicon-32x32.png`, `public/apple-touch-icon.png`
- **Galeri Foto Profil (Hero Carousel):** `public/images/profile/` (`arlen-01.jpg` hingga `arlen-04.jpg`, dikonfigurasi di `src/data/portfolio.js` → `hero.profileGallery`)
- **Dokumen CV:** `public/files/CV_Arlen_Prima_Dinova.pdf`
- **Screenshot Proyek QUIZIFY:** `public/images/projects/quizify/` (`user-dashboard.png`, `quiz-list.png`, `quiz-session.png`, `quiz-result.png`, `leaderboard.png`, `admin-dashboard.png`)
- **Screenshot Proyek TRAGAtrans:** `public/images/projects/tragatrans/` (`desktop-hero.png`, `mobile-hero.png`)

## Lisensi Pihak Ketiga

Lihat [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) untuk atribusi alat bantu desain internal yang digunakan selama pengembangan.
