# TripTrove — Perencana Perjalanan (Next.js + TypeScript)
Jalankan: `npm install && npm run dev` → http://localhost:3000
- Halaman: Beranda, Trip Saya, Itinerary, Detail Tempat, Anggaran, Kolaborator
- Mobile-first: bottom-nav (360+), sidebar (768+), sidebar lebar + grid 3–4 kolom (1280+)
- State: loading skeleton, empty, error (coba lagi), success (toast); validasi form dengan label permanen
- Data dummy di `lib/data.ts` & `lib/store.tsx` (siap diganti API)
- Uji responsif di 360, 768, 1280 px; jalankan Lighthouse Accessibility (target ≥ 90)


    ## Pengelolaan SCM

    Proyek TripTrove dikelola menggunakan Git dan GitHub.

    ### Branch
    - main: branch utama proyek.
    - development: branch untuk pengembangan fitur.

    ### Versi
    - v0.1: baseline awal proyek.