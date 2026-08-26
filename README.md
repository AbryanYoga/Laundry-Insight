# 🧺 LaundryInsight – Smart Analytics Dashboard

<p align="center">
  <img src="https://img.shields.io/badge/Version-2.2.0-blue.svg?style=for-the-badge&logo=appveyor" alt="Version">
  <img src="https://img.shields.io/badge/Platform-Google%20Apps%20Script-green.svg?style=for-the-badge&logo=google" alt="Platform">
  <img src="https://img.shields.io/badge/Database-Google%20Sheets-0F9D58.svg?style=for-the-badge&logo=googlesheets" alt="Database">
  <img src="https://img.shields.io/badge/License-MIT-orange.svg?style=for-the-badge" alt="License">
</p>

<p align="center">
  <b>Solusi Pembukuan & Analytics Bisnis Laundry Gratis, Real-Time, Tanpa Server Eksternal!</b>
</p>

<p align="center">
  <a href="#-demo-langsung"><b>Coba Demo</b></a> •
  <a href="#-mockup--preview-aplikasi"><b>Mockup Video</b></a> •
  <a href="#-fitur-unggulan"><b>Fitur Utama</b></a> •
  <a href="#️-stack-teknologi"><b>Teknologi</b></a> •
  <a href="#-panduan-instalasi--deployment"><b>Panduan Instalasi</b></a> •
  <a href="#-panduan-testing-import"><b>Cara Testing</b></a> •
  <a href="#-troubleshooting"><b>Troubleshooting</b></a>
</p>

---

## 🚀 Mengapa LaundryInsight?

Mencatat transaksi keuangan bisnis laundry sering kali menyita waktu jika dilakukan manual, sementara aplikasi kasir berbayar membutuhkan biaya berlangganan bulanan.

**LaundryInsight** hadir sebagai solusi *Smart Analytics Dashboard* gratis yang berjalan penuh di atas ekosistem **Google Apps Script** dan **Google Sheets**. Anda mendapatkan kontrol penuh atas data Anda tanpa memikirkan biaya server atau langganan!

### ✨ Ringkasan Keunggulan

- ⚡ **100% Serverless & Gratis:** Berjalan sepenuhnya di atas infrastruktur Google Apps Script.
- 🔐 **Data Murni Milik Anda:** Semua database tersimpan rapi di Google Drive/Spreadsheet akun Anda sendiri.
- 🪄 **Zero Setup (Auto-Provisioning):** Aplikasi otomatis membuatkan struktur database saat pertama kali dijalankan.
- 📊 **Visual & Intuitive:** Grafik interaktif, KPI otomatis, hingga proyeksi keuangan akhir bulan.
- 🌙 **Theme-Aware:** Dukungan penuh mode *Light*, *Dark*, dan *Auto (System)*.

---

## 🔗 Demo Langsung

Ingin langsung mencoba tanpa install? Silakan akses tautan demo di bawah ini:

👉 **[Buka Web App LaundryInsight](https://script.google.com/macros/s/AKfycbxwCUa8Rs3IZ1MOrSRg8zvhUCdRiweOftKeT4zELUdXrqIm8Gw4G6zWfJPj7zaHO67a/exec)**

---

## 📹 Mockup & Preview Aplikasi

Lihat demo visual dan penggunaan aplikasi secara langsung melalui video YouTube di bawah ini:

[![Mockup LaundryInsight](https://img.youtube.com/vi/gdEJ-8NcSjQ/maxresdefault.jpg)](https://youtu.be/gdEJ-8NcSjQ)

> 🎬 **[Klik di sini untuk menonton Video Mockup LaundryInsight di YouTube](https://youtu.be/gdEJ-8NcSjQ)**

---

## 🌟 Fitur Unggulan

<details>
<summary><b>📈 Dashboard & Real-Time KPI (Klik untuk detail)</b></summary>

<br>

- **Kartu KPI Bisnis:** Lacak Pemasukan Total, Pengeluaran, Laba Bersih, dan *Profit Margin* secara instan.
- **Filter Waktu Fleksibel:** Lihat performa Hari Ini, Minggu Ini, Bulan Ini, Tahun Ini, atau pilih periode khusus.
- **Grafik Interaktif (Chart.js):**
  - Tren Pendapatan vs Pengeluaran Bulanan.
  - Diagram Pie Distribusi Kategori Pengeluaran.
  - Tren Profit Harian.
- **Daftar Transaksi Terbaru:** Akses cepat ke 100 transaksi terakhir dengan pencarian langsung.

</details>

<details>
<summary><b>🔍 Analytics & Insight Mendalam (Klik untuk detail)</b></summary>

<br>

- **Proyeksi Akhir Bulan:** Estimasi otomatis pendapatan & profit di akhir bulan berdasarkan rata-rata harian.
- **Top Performers:**
  - 👑 **Top 5 Pelanggan** paling loyal.
  - 🧺 **Top 5 Jenis Layanan** paling laris (Cuci Kiloan, Dry Clean, Express, dll).
  - 🏪 **Top 5 Supplier/Toko** tempat belanja paling sering.
- **Full Data Explorer:** Tabel lengkap seluruh transaksi tanpa batasan baris + fitur pencarian & *pagination*.

</details>

<details>
<summary><b>✍️ Input Transaksi Mudah (Klik untuk detail)</b></summary>

<br>

- **Tab Pemasukan (Income):** Pencatatan per pelanggan/kg, kalkulasi total otomatis, status pembayaran, dan nomor invoice otomatis.
- **Tab Pengeluaran (Expense):** Pencatatan operasional, pembelian deterjen/parfum, biaya utilitas, dan info supplier.

</details>

<details>
<summary><b>📥 Export Data & Koneksi Database (Klik untuk detail)</b></summary>

<br>

- **Export CSV Super Rapi:** Dilengkapi *UTF-8 BOM Header* agar file CSV saat dibuka di Microsoft Excel huruf & karakternya tidak berantakan.
- **Multi-Spreadsheet Support:** Bisa hubungkan/ganti database ke spreadsheet milik sendiri kapan saja.

</details>

---

## 🛠️ Stack Teknologi

| Layer | Teknologi Utama | Peran & Detail |
|---|---|---|
| **Backend** | Google Apps Script | Engine server-side (`Code.gs`), manajemen data, dan API logic |
| **Frontend** | HTML5 + CSS3 + JS | Single Page Application (SPA) responsif tanpa reload |
| **Database** | Google Sheets | Penyimpanan data dengan 2 tab: `Income` & `Expense` |
| **Caching & Sesi** | `CacheService` & `Properties` | Cache data 5 menit untuk akses super cepat & hemat API |
| **Visualisasi** | Chart.js v4.4.0 | Grafik interaktif & otomatis menyesuaikan warna tema |
| **Ikon & Font** | Plus Jakarta Sans & Inline SVG | Antarmuka modern, bersih, tanpa dependensi eksternal berat |

---

## 🏛️ Struktur Halaman App

```text
LaundryInsight Web App
├── 📊 Dashboard      --> Ringkasan KPI, Grafik Tren, & 100 Transaksi Terakhir
├── 🔍 Analytics      --> Proyeksi Keuangan, Top Customer/Supplier, & Full Table
├── ✍️ Input Data     --> Form Pemasukan (Income) & Pengeluaran (Expense)
├── ⚙️ Settings       --> Auto-Provisioning, Import Spreadsheet, Reset Cache, & Tema
└── 📥 Export CSV     --> Modal Export Data kustom rentang waktu
```

---

## 📦 Panduan Instalasi & Deployment

Ikuti langkah-langkah berikut untuk men-deploy LaundryInsight ke akun Google Anda sendiri:

### Prasyarat

- Akun Google aktif (Gmail)
- Akses ke [Google Apps Script](https://script.google.com)
- Sudah menginstall [clasp](https://github.com/google/clasp) *(opsional, untuk deploy via CLI)*

### Langkah 1 — Buat Project Apps Script Baru

1. Buka [script.google.com](https://script.google.com) dan login dengan akun Google Anda.
2. Klik **+ New project** di pojok kiri atas.
3. Beri nama project, misalnya: `LaundryInsight`.

### Langkah 2 — Salin File Source Code

Copy-paste isi dari masing-masing file berikut ke editor Apps Script:

| File di Repo | File di Apps Script |
|---|---|
| `Code.gs` | `Code.gs` (file utama / default) |
| `Index.html` | Buat file baru HTML → `Index.html` |
| `Style.html` | Buat file baru HTML → `Style.html` |
| `Script.html` | Buat file baru HTML → `Script.html` |
| `appsscript.json` | Aktifkan "Show appsscript.json" di Project Settings, lalu paste |

> **Cara membuat file HTML baru:** Klik ikon `+` di samping "Files" → pilih **HTML**.

### Langkah 3 — Deploy sebagai Web App

1. Klik menu **Deploy** → **New deployment**.
2. Klik ikon ⚙️ di samping "Select type" → pilih **Web app**.
3. Isi konfigurasi:
   - **Description:** `LaundryInsight v2.2.0`
   - **Execute as:** `Me (your-email@gmail.com)`
   - **Who has access:** `Anyone` *(untuk akses publik)* atau `Anyone with Google account`
4. Klik **Deploy** dan **Authorize access** jika diminta.
5. Salin **Web app URL** yang diberikan — itulah alamat aplikasi Anda!

### Langkah 4 — Setup Database Otomatis

Saat pertama kali membuka Web App, klik tombol **⚙️ Settings** lalu pilih **"Buat Database Baru (Auto-Provision)"**. Aplikasi akan otomatis membuat Google Spreadsheet baru sebagai database Anda.

---

## 🧪 Panduan Testing Import

Untuk menguji aplikasi dengan data contoh sebelum digunakan sungguhan:

### Import Data Contoh via CSV

1. Buka halaman **⚙️ Settings** di Web App.
2. Scroll ke bagian **"Koneksi Database"** → klik **"Import dari CSV"**.
3. Siapkan file CSV dengan format kolom berikut:

**Format CSV Pemasukan (Income):**

```csv
Tanggal,Nama Pelanggan,Jenis Layanan,Berat (kg),Harga/kg,Total,Status,Catatan,No. Invoice
2024-01-15,Budi Santoso,Cuci Kiloan,3,8000,24000,Lunas,,INV-001
2024-01-15,Ani Wijaya,Express,2,15000,30000,Lunas,,INV-002
```

**Format CSV Pengeluaran (Expense):**

```csv
Tanggal,Kategori,Deskripsi,Jumlah,Supplier/Toko,Catatan
2024-01-15,Deterjen,Rinso 1kg,45000,Toko Makmur,
2024-01-15,Utilitas,Listrik Januari,250000,PLN,
```

4. Upload file CSV dan klik **"Proses Import"**.
5. Cek hasilnya di halaman **Dashboard** — data seharusnya langsung muncul.

### Verifikasi Data

Setelah import, pastikan:
- ✅ Kartu KPI menampilkan total yang sesuai
- ✅ Grafik tren terisi dengan data
- ✅ Halaman **Analytics** menampilkan Top Performers

---

## ❓ Troubleshooting

### 🔴 Aplikasi menampilkan error "Authorization Required"

**Penyebab:** Izin (permission) Apps Script belum diberikan.

**Solusi:**
1. Buka kembali Web App URL di browser.
2. Klik **"Review Permissions"** → login dengan akun Google yang sama saat deploy.
3. Klik **"Allow"** untuk memberikan izin akses.

---

### 🔴 Data tidak muncul / Dashboard kosong setelah pertama kali buka

**Penyebab:** Database spreadsheet belum dibuat.

**Solusi:**
1. Buka halaman **⚙️ Settings**.
2. Klik **"Buat Database Baru (Auto-Provision)"**.
3. Tunggu proses selesai, lalu refresh halaman.

---

### 🔴 File CSV hasil export rusak / karakter aneh di Excel

**Penyebab:** Excel tidak mendeteksi encoding UTF-8 secara otomatis.

**Solusi:**
1. Buka Excel → **Data** → **From Text/CSV**.
2. Pilih file CSV yang didownload.
3. Pada dialog import, set **File Origin** ke `65001: Unicode (UTF-8)`.
4. Klik **Load**.

---

### 🔴 Grafik tidak muncul

**Penyebab:** Koneksi CDN Chart.js terblokir atau data kosong.

**Solusi:**
- Pastikan koneksi internet stabil saat membuka aplikasi.
- Pastikan sudah ada minimal 1 data transaksi di database.
- Coba **Reset Cache** di halaman Settings, lalu refresh.

---

### 🔴 Tombol "Deploy" tidak ada / tidak bisa deploy ulang

**Penyebab:** Project Apps Script belum pernah di-deploy sama sekali.

**Solusi:**
1. Pastikan semua file (`Code.gs`, `Index.html`, `Style.html`, `Script.html`) sudah ada.
2. Klik **Deploy** → **New deployment** (bukan *Manage deployments*).
3. Ikuti kembali [Langkah 3](#langkah-3--deploy-sebagai-web-app) di atas.

---

## 📄 Lisensi

Proyek ini dirilis di bawah lisensi **MIT**. Silakan gunakan, modifikasi, dan distribusikan secara bebas dengan tetap mencantumkan atribusi.

---

<p align="center">
  Dibuat dengan ❤️ menggunakan Google Apps Script &amp; Google Sheets<br>
  <b>LaundryInsight</b> — Gratis, Mudah, dan Data Milik Anda Sendiri.
</p>