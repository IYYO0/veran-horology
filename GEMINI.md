# VÉRAN HOROLOGY

Stack: React + Vite, Tailwind v4, React Router, GSAP, Lenis, Zustand. Tanpa backend, data statis di /src/data.

Aturan:

- Baca DESIGN.md sebelum mengubah UI. Pakai token Tailwind, jangan hardcode warna/font
- Mobile-first (cek 360, 768, 1280px)
- Satu section = satu komponen. Satu fitur interaktif = satu file di /src/features
- Kerjakan SATU tahap per perintah, sebutkan file yang berubah, jangan rewrite file lain
- Animasi wajib punya fallback prefers-reduced-motion, cleanup GSAP di useEffect
- Aset hanya yang berlisensi jelas, catat di /ASSETS.md
- Copy website: Bahasa Inggris, nada editorial mewah, singkat
- Kalau ragu atau ada instruksi bertentangan, TANYA dulu
- Layout hero asimetris (12 kolom), bukan teks tengah-tengah generik. Jam analog dibuat sendiri pakai SVG, bukan foto stok
