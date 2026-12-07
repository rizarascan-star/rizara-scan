# RIZARA SCAN - Smart QR Generator

Dikembangkan dan dimiliki oleh Rizky & Arinda. (c) 2026 All Rights Reserved.

Aplikasi web statis (HTML, CSS, JavaScript murni, tanpa framework dan tanpa proses build) untuk membuat QR Code dari link apa pun, dengan warna pilihan dan logo sekolah/instansi di tengah, lalu mengunduhnya sebagai PNG atau PDF siap cetak.

## Struktur proyek

```
rizara-scan/
├── public/                  <- seluruh isi website (inilah yang ditayangkan)
│   ├── index.html           struktur halaman
│   ├── css/style.css        tampilan (warna ada di variabel :root)
│   ├── js/app.js            logika: buat QR, logo tengah, PNG, PDF
│   ├── sw.js                service worker (cache/offline)
│   ├── manifest.webmanifest agar bisa dipasang ke layar utama
│   └── assets/              logo dan ikon aplikasi
├── vercel.json              pengaturan Vercel (folder output = public)
├── package.json             nama proyek + perintah menjalankan lokal
└── .vscode/                 saran ekstensi dan pengaturan VS Code
```

## Menjalankan di VS Code

1. Buka folder `rizara-scan` di VS Code (File > Open Folder).
2. Pasang ekstensi **Live Server** (VS Code akan menyarankannya otomatis).
3. Klik kanan `public/index.html` > **Open with Live Server**.

Alternatif lewat terminal (butuh Node.js): `npm run dev`, lalu buka alamat yang tampil.

> Jangan buka `index.html` dengan klik dua kali (alamat `file://`). Browser memblokir pembuatan gambar QR yang memakai file logo dari folder, sehingga QR bisa gagal dibuat. Pakai Live Server atau `npm run dev`.

## Menayangkan di Vercel

Cara 1, lewat GitHub (disarankan, otomatis tayang ulang setiap ada perubahan):
1. Unggah folder ini ke repositori GitHub.
2. Di Vercel pilih **Add New > Project**, lalu impor repositori tersebut.
3. Biarkan **Framework Preset: Other**, tanpa Build Command. Folder output sudah diatur lewat `vercel.json` (`public`). Jika Vercel menanyakannya, isi **Output Directory** dengan `public`.
4. Klik **Deploy**. Anda mendapat alamat `https://nama-proyek.vercel.app`. Domain sendiri bisa disambungkan di pengaturan Domains pada proyek Vercel.

Cara 2, lewat terminal: `npm i -g vercel`, lalu jalankan `vercel` dari folder ini dan ikuti petunjuknya.

## Bagian yang sering diubah

| Ingin mengubah | Lokasi |
|---|---|
| Warna tema | `public/css/style.css`, variabel di `:root` |
| Warna preset QR | `public/js/app.js`, array `PRESET` |
| Teks bawaan di bawah QR | `public/index.html`, kolom `id="cap"` |
| Tulisan footer pemilik | `public/index.html`, bagian `<footer>` |
| Tata letak PDF | `public/js/app.js`, fungsi `makePDF()` |
| Pembuatan gambar QR dan logo tengah | `public/js/app.js`, fungsi `build()` |
| Logo bawaan | ganti `public/assets/logo-rizara.png` (nama sama) |

## Pustaka yang dipakai

Dimuat dari CDN (cdnjs) dengan versi dikunci, jadi perlu internet saat pertama dibuka:
- qrcode-generator 1.4.4
- jsPDF 2.5.1
- Font Plus Jakarta Sans (Google Fonts)

Jika ingin tanpa CDN, unduh pustaka itu ke `public/js/` lalu ubah tag `<script>` di `index.html`.

## Catatan service worker

`sw.js` menyimpan file aplikasi di perangkat pengguna. Setiap kali Anda mengubah file di `public/`, naikkan nama cache di baris pertama `sw.js` (misalnya `rizara-scan-v2`) supaya pengunjung mendapat versi terbaru.
