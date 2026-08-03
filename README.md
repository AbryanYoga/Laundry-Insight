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
├── ⚙️  Settings       --> Auto-Provisioning, Import Spreadsheet, Reset Cache, & Tema
└── 📥 Export CSV     --> Modal Export Data kustom rentang waktu
```

---

## 📦 Cara Kerja Penyimpanan Data

- **Auto-Provisioning:** Saat aplikasi pertama kali dibuka, `PropertiesService` mengecek spreadsheet terhubung. Jika belum ada, sistem akan membuatkan spreadsheet baru secara otomatis.

- **Skema Kolom Database:**

  | Sheet | Kolom |
  |---|---|
  | **Income** | Tanggal \| Invoice \| Nama Pelanggan \| Jenis Layanan \| Berat (Kg) \| Harga per Kg \| Total \| Metode Pembayaran \| Status \| Catatan \| ID |
  | **Expense** | Tanggal \| Kategori \| Nama Barang \| Jumlah \| Harga \| Total \| Supplier \| Catatan \| ID |

- **Performa Tinggi:** Pembacaan data menggunakan `CacheService` (5 menit). Cache dibersihkan otomatis saat ada transaksi baru, penghapusan data, atau perubahan database.

---

## 🚀 Panduan Instalasi / Deployment

Ingin memasang versi milik Anda sendiri? Ikuti langkah mudah berikut:

1. Buka **[Google Apps Script](https://script.google.com)** dan buat project baru.
2. Buat **4 file** sesuai repositori ini:
   - `Code.gs` — Script Backend
   - `Index.html` — HTML Utama
   - `Style.html` — Styling & CSS
   - `Script.html` — Logika Client-Side JS
3. Klik tombol **Deploy → New deployment**.
4. Pilih tipe **Web app** dan atur konfigurasi:
   - **Execute as:** Me
   - **Who has access:** Anyone *(atau sesuaikan dengan kebutuhan Anda)*
5. Klik **Deploy**, lalu salin URL Web App (`/exec`) yang dihasilkan.
6. Buka link tersebut — aplikasi siap digunakan dan spreadsheet pertama Anda **otomatis dibuat!**

---

## 🧪 Panduan Testing Import

Untuk menguji fitur **"Import / Hubungkan Spreadsheet Sendiri"** di halaman Settings, Anda bisa menggunakan link contoh spreadsheet publik berikut:

- 🟢 **Spreadsheet Pemasukan (Income):**
  [https://docs.google.com/spreadsheets/d/1_deUxf51KgOWMzQgk5MZklxpO1ygENREG4mZEoTGW64/edit?usp=sharing](https://docs.google.com/spreadsheets/d/1_deUxf51KgOWMzQgk5MZklxpO1ygENREG4mZEoTGW64/edit?usp=sharing)

- 🔴 **Spreadsheet Pengeluaran (Expense):**
  [https://docs.google.com/spreadsheets/d/1m_I-tbKCEQZaOlGLT7b_z81TqiQM1XdnQRk31h5nzXk/edit?usp=sharing](https://docs.google.com/spreadsheets/d/1m_I-tbKCEQZaOlGLT7b_z81TqiQM1XdnQRk31h5nzXk/edit?usp=sharing)

### Langkah Testing:

1. Masuk ke halaman **Settings** pada aplikasi.
2. Pada bagian **Import / Hubungkan Spreadsheet Sendiri**, tempelkan URL Pemasukan dan Pengeluaran di atas pada kolom yang sesuai.
3. Klik **Hubungkan** dan konfirmasi dialog.
4. Aplikasi akan menghubungkan database baru dan langsung memperbarui data di **Dashboard & Analytics**.

> 💡 **Catatan:** Menghubungkan spreadsheet baru **tidak akan menghapus** data di spreadsheet lama Anda.

---

## 🔧 Troubleshooting

| Masalah | Kemungkinan Penyebab | Solusi |
|---|---|---|
| Data baru tidak muncul | Cache browser/server masih tersimpan | Klik tombol **Refresh** di header atau **Reset Cache System** di menu Settings. |
| Gagal menghubungkan spreadsheet | URL salah / akun tidak memiliki akses edit | Pastikan spreadsheet diakses dari akun Google yang sama dan memiliki izin edit. |
| Tombol Refresh/Scroll tidak bereaksi | Menggunakan versi terdahulu | Pastikan file `Script.html` sudah menggunakan patch v2.2.0 (`UI.scrollTop()` dan `App.refreshData()`). |
| Warna grafik kontrasnya aneh | Grafik dirender sebelum perubahan tema selesai | Refresh halaman atau ganti tema kembali untuk menggambar ulang grafik *(re-render)*. |

---

## 📜 Lisensi

Proyek ini dilisensikan di bawah **MIT License** — bebas digunakan, dimodifikasi, dan didistribusikan kembali untuk kebutuhan komersial maupun non-komersial.
