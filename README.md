# EduManage - Manajemen Siswa

Aplikasi manajemen data siswa berbasis web menggunakan PHP native, MySQL/MariaDB, Bootstrap 5, dan JavaScript.

## Fitur

- Menampilkan statistik total siswa, kelas, dan jurusan
- Menambah, mengubah, dan menghapus data siswa
- Pencarian data berdasarkan NIS atau nama
- Filter data berdasarkan kelas dan jurusan
- Pagination pada tabel data siswa
- Ekspor data ke format Excel (CSV) dan PDF
- Tampilan responsif untuk desktop dan perangkat mobile

## Teknologi

- PHP
- MySQL atau MariaDB
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Bootstrap Icons
- jsPDF dan jsPDF-AutoTable

## Struktur Direktori

```text
manajemen_siswa/
|-- css/
|   `-- style.css
|-- js/
|   `-- script.js
|-- proses/
|   |-- tampil.php
|   |-- tambah.php
|   |-- edit.php
|   `-- hapus.php
|-- index.php
|-- koneksi.php
`-- README.md
```

## Persyaratan

- XAMPP atau server web dengan PHP
- MySQL atau MariaDB
- Browser modern
- Ekstensi PHP MySQLi aktif

## Instalasi

1. Clone atau pindahkan folder proyek ke direktori web server XAMPP:

   ```text
   C:\xampp\htdocs\manajemen_siswa
   ```

2. Jalankan Apache dan MySQL melalui XAMPP Control Panel.

3. Buka `phpMyAdmin` melalui:

   ```text
   http://localhost/phpmyadmin
   ```

4. Buat database bernama `db_manajemen_siswa`, lalu buat tabel `siswa`:

   ```sql
   CREATE DATABASE db_manajemen_siswa
   CHARACTER SET utf8mb4
   COLLATE utf8mb4_general_ci;

   USE db_manajemen_siswa;

   CREATE TABLE siswa (
       id INT UNSIGNED NOT NULL AUTO_INCREMENT,
       nis VARCHAR(30) NOT NULL,
       nama VARCHAR(100) NOT NULL,
       kelas VARCHAR(50) NOT NULL,
       jurusan VARCHAR(50) NOT NULL,
       PRIMARY KEY (id),
       UNIQUE KEY unique_nis (nis)
   );
   ```

5. Pastikan konfigurasi database pada `koneksi.php` sesuai dengan server lokal:

   ```php
   $host = "localhost";
   $user = "root";
   $password = "";
   $database = "db_manajemen_siswa";
   ```

6. Buka aplikasi melalui browser:

   ```text
   http://localhost/manajemen_siswa
   ```

## Cara Penggunaan

1. Klik **Tambah Siswa** untuk membuka form penambahan data.
2. Isi NIS, nama lengkap, kelas, dan jurusan, lalu klik **Simpan Data**.
3. Gunakan tombol edit untuk memperbarui data siswa.
4. Gunakan tombol hapus untuk menghapus data siswa.
5. Cari siswa menggunakan kolom pencarian atau gunakan filter kelas dan jurusan.
6. Gunakan tombol **Export Excel** atau **Export PDF** untuk mengunduh data yang sedang ditampilkan.

## Catatan

- Kolom NIS menggunakan nilai unik sehingga NIS yang sama tidak dapat didaftarkan dua kali.
- Ekspor Excel menghasilkan file CSV berformat `laporan_data_siswa.csv`.
- Ekspor PDF menghasilkan file `laporan_data_siswa.pdf`.
