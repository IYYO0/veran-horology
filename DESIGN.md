# VÉRAN HOROLOGY — Design System

Art direction: Industrial Luxury. Mechanical engineering meets editorial.
Tagline: Beyond Time. Crafted to Last.

## Color tokens

| Token    | Hex     | Pakai untuk                              |
| -------- | ------- | ---------------------------------------- |
| navy     | #101B25 | Background utama                         |
| charcoal | #202426 | Section gelap alternatif                 |
| steel    | #526777 | Surface sekunder, kartu di atas navy     |
| bone     | #EAE7DF | Section terang, teks di atas gelap       |
| copper   | #A66F4F | Aksen: heading besar, garis, ikon, hover |
| silver   | #AEB7BA | Border tipis, detail, teks sekunder      |

Aturan warna:

- Copper TIDAK dipakai untuk teks di bawah 24px (kontras kurang).
- Satu section = satu warna dasar. Selang-seling navy → bone → charcoal.
- Tidak ada gradient warna-warni. Gradient hanya navy ke charcoal, halus.
- Border selalu 1px, silver opacity 20–30%.

## Typography

- Display: Instrument Serif (hanya regular + italic, JANGAN bold)
- Body: Manrope (400, 500, 600)
- Technical: IBM Plex Mono (label, angka spesifikasi, reference number, UPPERCASE kecil dengan letter-spacing 0.12em)

Skala: 12 / 14 / 16 / 20 / 32 / 56 / 96 / 160 (angka jam raksasa)

- Heading section: Instrument Serif 56–96px, line-height 1.0
- Body: Manrope 16–18px, line-height 1.7, maksimal 65 karakter per baris
- Label teknis: Plex Mono 12px uppercase

## Layout

- Grid 12 kolom, komposisi asimetris (misal teks 5 kol, gambar 7 kol)
- Spacing kelipatan 4px. Padding section: 160px desktop, 80px mobile
- Radius: 0–2px. Tanpa rounded card. Tombol persegi dengan border tipis
- Whitespace luas, jangan padat

## Motion

- Durasi 0.6–1.0s, easing cubic-bezier(0.22, 1, 0.36, 1)
- Reveal saat scroll: sekali saja, jangan diulang
- Tidak semua elemen dianimasikan. Maksimal 1 efek utama per section
- Hormati prefers-reduced-motion: matikan parallax, ticking, dan scroll-jacking
- Preloader maksimal 1.5 detik

## Signature interaction: Time as an Experience

- Hero menampilkan jam analog/digital dengan WAKTU ASLI pengunjung (Date())
- Saat scroll: jarum bergerak, angka berubah jadi typography besar (Plex Mono / Instrument Serif)
- Background bergeser antar fase waktu tetap dalam palet: steel → navy → charcoal
- Copy: "TIME DOES NOT WAIT. CRAFTSMANSHIP DOES."

## Sound of Precision

- Default MUTE. Audio hanya jalan setelah pengunjung klik tombol Sound
- Ticking, rotor, assembly, mesin presisi (file CC0/berlisensi jelas)
- Waveform sederhana (canvas/SVG) bergerak mengikuti audio
- Tombol sound selalu terlihat, state tersimpan di Zustand

## Homepage flow (9 section)

01 The First Second — cinematic intro + jam waktu asli
02 Anatomy of Time — struktur mekanis jam
03 The Movement — movement explorer interaktif (hotspot)
04 The Material — material selector
05 The Collection — produk sebagai karya seni (horizontal scroll)
06 Made by Time — proses pembuatan (timeline 4 tahap)
07 Your Own Creation — configurator (case, dial, strap)
08 The Legacy — sejarah + filosofi
09 Beyond Time — final statement + contact

## Komponen

- Button primary: border copper 1px, teks bone, hover isi copper + teks navy
- Button secondary: teks bone + garis bawah silver
- Product card: tanpa rounded, foto dominan, nama (display), reference (mono), harga (mono)
- Input form: garis bawah saja, label mono kecil

## Jangan lakukan

- Glow berlebihan, parallax di mana-mana, animasi di semua elemen
- Background hitam di seluruh halaman
- Rounded card berlebihan
- Teks kecil / kontras rendah
- Loading panjang demi keren
- 3D berat yang tidak punya fungsi
- Audio autoplay
- Hindari tampilan generik krem + serif + terracotta. Navy dominan, Bone maksimal 2 section.
