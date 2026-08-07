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
  <a href="#-stack-teknologi"><b>Teknologi</b></a> •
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

> 🎬 **[Klik di sini untuk menonton Video Mockup LaundryInsight di YouTube](https://youtu.be/gdEJ-8NcSjQ)** [00:00:00]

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