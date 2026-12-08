# Kosku — Sistem Manajemen Operasional Rumah Kos

> [!IMPORTANT]
> **Khusus Internal Pemilik Kos:** Aplikasi **Kosku** ini sementara dirancang dan digunakan **khusus untuk pemilik atau pengelola kos** sebagai sistem administrasi internal. Aplikasi ini belum menyediakan portal mandiri untuk penghuni maupun fitur pemesanan publik.

**Kosku** adalah aplikasi web berbasis *Single Page Application* (SPA) untuk mempermudah pemilik kos dalam mengelola ketersediaan kamar, data penghuni aktif, perhitungan sewa prorata, pencatatan pembayaran beserta denda, hingga daftar tugas operasional dan keluhan unit secara terpusat.

---

## Fitur Utama

### 1. Dashboard Ringkasan (`/`)
- Menampilkan ringkasan status seluruh unit kamar (**Siap Huni**, **Terisi**, dan **Perbaikan**).
- Menampilkan rekapitulasi keuangan kas masuk (lunas) dan total tagihan yang masih menunggak secara *real-time*.

### 2. Manajemen Unit Kamar (`/kamar`)
- **Tambah Unit Baru:** Menambahkan nomor kamar baru lengkap dengan pilihan tipe kamar, harga sewa bulanan, dan kustomisasi tag fasilitas.
- **Tipe Kamar Terstandar:** Mendukung 2 pilihan tipe utama (*AC + Kamar Mandi Dalam* dan *Non-AC + Kamar Mandi Dalam*) yang dapat diubah langsung pada kartu unit.
- **Kontrol Status & Filter:** Menyaring unit berdasarkan status serta mengubah status unit ke **Siap Huni (`KOSONG`)** atau **Perbaikan (`PERBAIKAN`)**. Mengosongkan kamar berstatus terisi otomatis membersihkan data penghuni dan tagihan aktif unit tersebut agar tetap sinkron.

### 3. Detail Kamar & Simulasi Sewa Prorata (`/kamar/:id`)
- **Edit Fasilitas Unit:** Menambah atau menghapus fasilitas spesifik pada masing-masing kamar.
- **Kalkulator Sewa Prorata:** Menghitung tagihan awal secara otomatis berdasarkan sisa hari berjalan dalam satu bulan (basis 30 hari).
- **Check-In Terintegrasi:** Mengisi data penghuni baru (Nama, No. Telepon/WA, Asal Kota) dan langsung mengubah status kamar menjadi **Terisi** sekaligus mencatat tagihan awal ke halaman **Pembayaran**.

### 4. Data Penghuni Aktif (`/penghuni`)
- Menampilkan daftar seluruh penghuni yang sedang menempati kamar beserta informasi kontak, asal kota, nomor unit, dan status pembayaran terkini.

### 5. Manajemen Pembayaran & Denda (`/pembayaran`)
- **Pencatatan Tagihan Bulanan:** Memilih unit kamar terisi, periode bulan, tanggal jatuh tempo (1–31), dan status pembayaran (**Lunas** / **Menunggak**) dengan proteksi anti-duplikasi periode.
- **Nominal Denda Manual & Status Otomatis:** Pengelola dapat menginput atau mengedit nominal denda secara manual, sementara sistem otomatis menetapkan status **Kena Denda** (`> Rp0`) atau **Tanpa Denda** (`Rp0`) serta penanda **Lewat Jatuh Tempo**.
- **Kontrol Transaksi:** Ubah status pembayaran langsung pada tabel maupun hapus riwayat tagihan yang sudah tidak diperlukan.

### 6. To-Do List Operasional & Keluhan (`/todo-list`)
- Mencatat daftar pekerjaan rutin pengelola kos dan laporan keluhan penghuni berdasarkan nomor kamar.
- Dilengkapi filter status (**Semua**, **Belum Selesai**, **Selesai**) dan penyimpanan otomatis di browser menggunakan `localStorage`.

### 7. Pengaman Konfirmasi Aksi
- Seluruh aksi penghapusan data (hapus tagihan, hapus tugas, hapus tag fasilitas, serta reset status kamar terisi) dilengkapi dialog konfirmasi (`window.confirm`) untuk mencegah penghapusan yang tidak disengaja.

---

## Teknologi yang Digunakan

- **React 19** — Pengelolaan antarmuka berbasis komponen dan *state* terpusat (`useState`, `useEffect`).
- **React Router** — Navigasi antarhalaman SPA tanpa *reload* browser.
- **Tailwind CSS** — Styling antarmuka responsif dan bersih.
- **Vite** — *Build tool* dan *development server*.
- **LocalStorage API** — Penyimpanan persisten untuk daftar tugas operasional dan keluhan.

---

## Struktur Direktori

```text
src/
├── components/
│   ├── ChecklistTugas.jsx   # Komponen To-Do List operasional & keluhan (LocalStorage)
│   ├── Footer.jsx           # Footer aplikasi
│   └── Navbar.jsx           # Navigasi utama aplikasi
├── data/
│   └── dataKos.js           # Data awal unit kamar dan riwayat pembayaran
├── pages/
│   ├── Beranda.jsx          # Halaman utama & ringkasan dashboard
│   ├── DaftarKamar.jsx      # Daftar unit, tambah kamar, & pengaturan tipe/status
│   ├── DemoHooks.jsx        # Halaman To-Do List Operasional & Keluhan
│   ├── DetailKamar.jsx      # Detail unit, edit fasilitas, & simulasi sewa prorata
│   ├── Fitur.jsx            # Penjelasan fitur sistem
│   ├── HalamanPenghuni.jsx  # Daftar penghuni aktif
│   ├── NotFound.jsx         # Halaman fallback 404
│   ├── Pembayaran.jsx       # Manajemen tagihan, jatuh tempo, & denda manual
│   └── Tentang.jsx          # Informasi sistem & profil pengelola
├── App.jsx                  # Pusat state (daftarKamar & transaksi) dan konfigurasi routing
└── main.jsx                 # Entry point aplikasi React
```

---

## Menjalankan Proyek Secara Lokal

1. Clone repositori ini:
   ```bash
   git clone [https://github.com/RIOU-CODER/kosku.git](https://github.com/RIOU-CODER/kosku.git)
   cd kosku
   ```
2. Pasang dependensi:
   ```bash
   npm install
   ```
3. pasang taildwind:
   ```bash
   npm install tailwindcss @tailwindcss/vite
   ```
4. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
---

## Pengembang

- **Nama:** Ryandra Yusuf ([@RIOU-CODER](https://github.com/RIOU-CODER))
- **Lokasi Properti:** Bekasi, Jawa Barat
