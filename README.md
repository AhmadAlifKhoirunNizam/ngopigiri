# NgopiGiri v2.1 — Sistem Rekomendasi Kafe Sekitar Kampus UNUGIRI Bojonegoro

**NgopiGiri** adalah aplikasi web *client-side* untuk membantu mahasiswa **Universitas Nahdlatul Ulama Sunan Giri (UNUGIRI) Bojonegoro** menemukan kafe yang sesuai sebagai tempat belajar, berdiskusi, maupun mengerjakan tugas. Sistem ini menggunakan metode **Weighted Hybrid Filtering** yang memadukan *Cosine Similarity* biner pada atribut harga dan fasilitas, jarak geografis berbasis *Haversine Formula* dengan normalisasi invers, serta normalisasi *rating* publik Google Maps pada **32 kafe terverifikasi** di Kabupaten Bojonegoro.

---

## Fitur Utama

- **Filter Preferensi Lengkap:** Kategori harga (Murah, Sedang, Mahal, atau Semua), 7 atribut fasilitas (*Wi-Fi*, *Colokan*, *Ruang AC*, *Indoor*, *Outdoor*, *Semi-Outdoor*, *Parkir Luas*), pencarian nama kafe, *slider* radius maksimal (`0,5–5,0 km`, langkah `0,5 km`, bawaan `3,5 km`), dan *slider* jumlah peringkat (`Top 1`–`Semua 32`, bawaan `Top 5`).
- **4 Preset Skenario Cepat:** *Nugas Hemat*, *Nongkrong AC*, *Santai Outdoor*, dan *Semua Kafe*.
- **3 Mode Pembobotan Hybrid:**
  - **Seimbang (bawaan):** `50%` Cosine · `30%` Jarak · `20%` Rating
  - **Terdekat:** `25%` Cosine · `60%` Jarak · `15%` Rating
  - **Fasilitas:** `75%` Cosine · `15%` Jarak · `10%` Rating
- **Peta Interaktif & Pelacakan GPS:** Dibangun dengan **Leaflet 1.9.4** dan *basemap* **Esri World Light Gray Canvas & Reference** tanpa kunci API eksternal, lengkap dengan tombol **Gunakan Lokasi GPS Saya** untuk menghitung ulang jarak dari posisi pengguna aktif serta kotak legenda statis di sudut peta.
- **Transparansi Skor:** Tampilan dapat dialihkan antara tab **Kartu** dan **Tabel Skor**, dilengkapi rincian kontribusi tiap komponen (`Scos`, `Sjarak`, `Srating`, dan `Shybrid`) serta modal metodologi **Arsitektur Hybrid Filtering**.
- **Empty-State Fallback:** Jika tidak ada kafe cocok dalam radius terpilih, sistem otomatis menyarankan hingga 3 alternatif terdekat beserta tombol **Perluas Radius ke 3.5 km**.
- **Bandingkan & Bagikan:** Bandingkan hingga 3 kafe secara berdampingan, buka rute langsung ke Google Maps, dan salin ringkasan teks siap kirim ke **WhatsApp**.

---

## Pembaruan di v2.1

1. **Slider Interaktif Jumlah Peringkat (`Top 1` – `Semua 32`):** Pengguna bebas mengatur batas jumlah peringkat yang ditampilkan dari 1 hingga seluruh 32 kafe.
2. **Penyempurnaan Ergonomi Mobile:** Pill kampus ringkas 1 baris (`UNUGIRI`), efek *gradient fade* pada bilah skenario geser horizontal, tombol kartu (`Bandingkan` & `Maps`) selebar kartu, serta tombol mengambang bawah (`Daftar Kafe` / `Peta Kampus`) yang proporsional.
3. **Optimalisasi Desktop & Legenda Peta:** Jarak antar-input filter lebih ringkas tanpa *scrollbar* internal, legenda skor menyatu langsung di setiap kartu, serta kotak legenda statis di sudut peta untuk keperluan dokumentasi artikel jurnal.

---

## Metode & Rumus Skoring

Skor akhir setiap kafe dihitung secara linear dari tiga komponen ternormalisasi:

```text
S_hybrid = w1 * S_cos + w2 * S_jarak + w3 * S_rating
```

| Komponen | Formula / Aturan | Keterangan |
| :--- | :--- | :--- |
| `S_cos` | `\|P ∩ C\| / sqrt(\|P\| * \|C\|)` | *Cosine Similarity* biner pada 10 dimensi fitur (3 kelas harga + 7 fasilitas); bernilai `1.000` jika tidak ada filter aktif (`\|P\| = 0`). |
| `S_jarak` | `1 / (d + 1)` | Normalisasi invers jarak *Haversine* (`R = 6.371,0 km`) dari titik Kampus UNUGIRI (`-7.1682, 111.8940`) atau koordinat GPS aktif. |
| `S_rating` | `rating / 5.0` | Normalisasi *rating* publik Google Maps sebagai indikator kualitas awal (*cold-start*). |

Jarak `d` dibulatkan ke 2 angka di belakang koma, sedangkan seluruh komponen skor dan `S_hybrid` dibulatkan ke 3 angka di belakang koma.

---

## Ringkasan Dataset (`n = 32`)

Dataset dihimpun melalui *web scraping* Google Maps berbasis **Playwright** untuk atribut dasar, dilengkapi observasi dan anotasi manual untuk kategori harga serta 7 atribut fasilitas (data mentah tersimpan per 18 November 2026), lalu dibersihkan dari inkonsistensi spasi dan duplikasi token.

- **Jarak dari UNUGIRI:** `0,45–3,11 km` (rata-rata `1,92 km`, median `2,00 km`)
- **Rating Google Maps:** `4,3–4,9` (rata-rata `4,59`, median `4,60`)
- **Jumlah Ulasan:** `18–1.673` ulasan (total `12.915` ulasan; rata-rata `403,6`, median `244,0`)
- **Distribusi Kategori Harga:**
  - `harga_sedang` (Rp15.000–Rp30.000): `21` kafe (`65,6%`)
  - `harga_murah` (< Rp15.000): `10` kafe (`31,3%`)
  - `harga_mahal` (> Rp30.000): `1` kafe (`3,1%`)
- **Distribusi Fasilitas:** `wifi` (`31`), `indoor` (`29`), `outdoor` (`23`), `ac` (`22`), `colokan` (`20`), `parkir_luas` (`20`), `semi_outdoor` (`5`)

---

## Hasil Evaluasi (`Precision@5`)

Evaluasi dilakukan pada **10 skenario preferensi mahasiswa (S1–S10)** dengan dua ambang relevansi: **Ketat** (`100%` atribut skenario terpenuhi) dan **Praktis** (`≥ 75%` atribut terpenuhi).

| Mode Bobot | Bobot (`Cos / Jarak / Rating`) | Rata-rata Ketat (`100%`) | Rata-rata Praktis (`≥ 75%`) |
| :--- | :---: | :---: | :---: |
| **Seimbang** *(bawaan)* | `50% / 30% / 20%` | **78,0%** | **94,0%** |
| **Fasilitas** | `75% / 15% / 10%` | **86,0%** | **96,0%** |
| **Terdekat** | `25% / 60% / 15%` | **34,0%** | **54,0%** |

---

## Teknologi & Struktur Berkas

Aplikasi berjalan sepenuhnya di sisi klien (*static site*) tanpa *backend* maupun *database* eksternal:

```text
.
├── index.html   # Struktur halaman, filter, kartu rekomendasi, tabel skor, dan modal metodologi
├── style.css    # Gaya editorial light-mode & tata letak responsif desktop/mobile
├── app.js       # Dataset 32 kafe, algoritma Hybrid Filtering, peta Leaflet, dan interaksi UI
└── README.md    # Dokumentasi proyek
```

**Dependensi eksternal (via CDN HTTPS):**
- Leaflet `1.9.4`
- Esri World Light Gray Canvas & Reference *tiles*
- Google Fonts (*Plus Jakarta Sans* & *JetBrains Mono*)

---

## Cara Menjalankan

### Secara Lokal
1. Ekstrak seluruh berkas proyek ke dalam satu folder.
2. Buka `index.html` langsung di browser modern (Chrome, Edge, atau Firefox) untuk mencoba filter, peta, dan perbandingan kafe.
3. Jika ingin menguji fitur **Gunakan Lokasi GPS Saya** secara lokal, jalankan melalui server lokal (misalnya ekstensi *Live Server* di VS Code) karena browser membatasi API Geolocation hanya pada `HTTPS` atau `localhost`.

### Deploy Online (Statis)
Proyek ini dapat langsung ditayangkan gratis tanpa konfigurasi *build* melalui **GitHub Pages** (branch `main`, folder `/ (root)`) maupun **Netlify Drop**. Pastikan seluruh berkas berada di *root* repositori dan koneksi menggunakan `HTTPS` agar fitur GPS berjalan normal.

---

## Tim Pengembang

**Program Studi Teknik Informatika — Universitas Nahdlatul Ulama Sunan Giri (UNUGIRI) Bojonegoro**

- Ahmad Alif Khoirun Nizam
- Ilham Fajar Akbar
- Stefani Andini
