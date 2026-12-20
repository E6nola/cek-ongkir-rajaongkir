# Cek Ongkir Ekspedisi (RajaOngkir API)

Aplikasi kalkulasi dan perbandingan ongkos kirim domestik di Indonesia yang terintegrasi dengan **REST API RajaOngkir (Komerce API)** via PHP cURL (`ongkir1web.php`), dilengkapi **Live Interactive Demo** komparator multi-kurir untuk GitHub Pages.

## Live Interactive Demo

**[Buka Live Demo (GitHub Pages)](https://e6nola.github.io/cek-ongkir-rajaongkir/)**

Fitur pada antarmuka interaktif (`index.html`, `demo.css`, `demo.js`):
- **Lookup Provinsi & Kota Domestik**: Pemilihan provinsi dan 15 kota tujuan di Indonesia lengkap dengan tombol tukar asal-tujuan instan.
- **Kalkulator Berat Aktual & Volumetrik**: Preset berat cepat (`500 g`, `1 kg`, `2 kg`, `5 kg`), perhitungan bobot volumetrik `(P × L × T) / 6000`, serta validasi input terarah.
- **Komparator Multi-Kurir & Distribusi Kelas**: Filter cepat untuk **JNE**, **TIKI**, **POS Indonesia**, **SiCepat**, dan **J&T Express**, pengurutan *Termurah* atau *Tercepat*, serta sinkronisasi layanan terpilih ke panel rincian tarif.
- **Riwayat Rute (`localStorage`) & Cetak Estimasi**: Simpan, muat ulang, atau hapus riwayat rute lokal serta cetak lembar estimasi pengiriman (`@media print`).

## Backend PHP cURL (`ongkir1web.php`)

Berkas backend PHP tetap mempertahankan klien HTTP cURL penuh ke endpoint `https://rajaongkir.komerce.id/api/v1/calculate/domestic-cost` dengan pembacaan kredensial dari `.env` atau environment variable `RAJAONGKIR_API_KEY`.

## Menjalankan PHP Lokal

1. Salin repositori ke direktori server web lokal (misal: `htdocs/cek-ongkir-rajaongkir`).
2. Simpan API key RajaOngkir Shipping Cost pada berkas `.env` (`RAJAONGKIR_API_KEY=...`) atau environment variable sistem.
3. Buka melalui browser:
   ```text
   http://localhost/cek-ongkir-rajaongkir/ongkir1web.php
   ```
