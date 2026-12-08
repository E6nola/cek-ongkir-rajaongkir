# Cek Ongkir Ekspedisi (RajaOngkir API)

Aplikasi kalkulasi biaya pengiriman kurir ekspedisi domestik di Indonesia yang terintegrasi dengan **REST API RajaOngkir (Komerce API)** via PHP cURL, dilengkapi **Live Interactive Demo** komparator multi-kurir di GitHub Pages.

## Live Interactive Demo

**[Buka Live Demo (GitHub Pages)](https://e6nola.github.io/cek-ongkir-rajaongkir/)**

Fitur yang tersedia pada demo interaktif (`index.html`, `demo.css`, `demo.js`):
- **Selektor Kota Domestik & Matriks Zona**: Mendukung rute antar-kota di Indonesia (Semarang, Jakarta, Bandung, Yogyakarta, Surabaya, Denpasar, Medan, Palembang, Makassar, Balikpapan) dengan tombol tukar rute instan.
- **Kalkulator Berat Aktual & Volumetrik**: Menghitung bobot tagih (*chargeable weight*) otomatis dari berat aktual (gram) dan dimensi paket `(P × L × T) / 6000`.
- **Komparator Multi-Kurir**: Perbandingan kartu tarif untuk **JNE** (OKE/REG/YES), **POS Indonesia**, **TIKI**, **SiCepat**, dan **J&T Express**, lengkap dengan pengurutan *Termurah* / *Tercepat*.
- **Riwayat Perbandingan (`localStorage`) & Cetak Estimasi**: Simpan rute favorit secara lokal dan cetak lembar estimasi ongkos kirim (`@media print`).

## Arsitektur Asli (PHP cURL + RajaOngkir API)

Berkas backend PHP tetap dipertahankan utuh:
- `ongkir1web.php` — Antarmuka & klien HTTP cURL ke endpoint `https://rajaongkir.komerce.id/api/v1/calculate/domestic-cost`

## Panduan Instalasi PHP Lokal

1. Letakkan berkas pada direktori server web lokal Anda (misal: `htdocs/cek-ongkir-rajaongkir`).
2. Konfigurasikan API key RajaOngkir Shipping Cost pada berkas `.env` atau environment variable `RAJAONGKIR_API_KEY`.
3. Akses skrip PHP melalui browser:
   ```text
   http://localhost/cek-ongkir-rajaongkir/ongkir1web.php
   ```
