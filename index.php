
<?php
require_once "koneksi.php";
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>EduManage - Manajemen Siswa</title>

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<div class="app-container">

    <!-- SIDEBAR -->
    <aside class="sidebar" id="sidebar">
        <div class="sidebar-brand">
            <div class="brand-icon">
                <i class="bi bi-mortarboard-fill"></i>
            </div>
            <div>
                <h4>EduManage</h4>
                <span>Student Management</span>
            </div>
        </div>

        <div class="sidebar-menu">
            <p class="menu-label">MENU UTAMA</p>

            <a href="#" class="menu-item active">
                <i class="bi bi-grid-1x2-fill"></i>
                <span>Dashboard</span>
            </a>

            <a href="#dataSiswa" class="menu-item">
                <i class="bi bi-people-fill"></i>
                <span>Data Siswa</span>
            </a>
        </div>

        <div class="sidebar-bottom">
            <div class="admin-profile">
                <div class="admin-avatar">
                    <i class="bi bi-person-fill"></i>
                </div>
                <div>
                    <strong>Administrator</strong>
                    <span>Admin</span>
                </div>
            </div>
        </div>
    </aside>

    <!-- MAIN CONTENT -->
    <main class="main-content">

        <!-- TOPBAR -->
        <header class="topbar">
            <div class="topbar-left">
                <button class="menu-toggle" id="menuToggle">
                    <i class="bi bi-list"></i>
                </button>

                <div>
                    <span class="topbar-greeting">Selamat datang, Admin</span>
                    <h5>Dashboard</h5>
                </div>
            </div>

            <div class="topbar-right">
                <div class="date-info">
                    <i class="bi bi-calendar3"></i>
                    <span id="tanggalSekarang"></span>
                </div>
            </div>
        </header>

        <!-- CONTENT -->
        <div class="content-wrapper">

            <div class="page-heading">
                <div>
                    <h2>Dashboard</h2>
                    <p>Kelola dan pantau data siswa dengan mudah.</p>
                </div>

                <button class="btn-primary-custom" id="btnTambah">
                    <i class="bi bi-plus-lg"></i>
                    Tambah Siswa
                </button>
            </div>

            <!-- STATISTIK -->
            <div class="stats-grid">

                <div class="stat-card">
                    <div class="stat-info">
                        <span>Total Siswa</span>
                        <h3 id="totalSiswa">0</h3>
                        <small>Seluruh siswa terdaftar</small>
                    </div>
                    <div class="stat-icon purple">
                        <i class="bi bi-people-fill"></i>
                    </div>
                </div>

                <div class="stat-card">
                    <div class="stat-info">
                        <span>Total Kelas</span>
                        <h3 id="totalKelas">0</h3>
                        <small>Kelas yang tersedia</small>
                    </div>
                    <div class="stat-icon blue">
                        <i class="bi bi-building"></i>
                    </div>
                </div>

                <div class="stat-card">
                    <div class="stat-info">
                        <span>Total Jurusan</span>
                        <h3 id="totalJurusan">0</h3>
                        <small>Jurusan yang tersedia</small>
                    </div>
                    <div class="stat-icon orange">
                        <i class="bi bi-book-fill"></i>
                    </div>
                </div>

            </div>

            <!-- DATA SISWA -->
            <section class="data-card" id="dataSiswa">

                <div class="table-header">
                    <div>
                        <h5>Data Siswa</h5>
                        <p>Daftar seluruh siswa yang terdaftar.</p>
                    </div>

                    <div class="table-tools">

                        <div class="search-box">
                            <i class="bi bi-search"></i>
                            <input
                                type="text"
                                id="cari"
                                placeholder="Cari nama atau NIS..."
                            >
                        </div>

                        <select id="filterKelas" class="filter-select">
                            <option value="">Semua Kelas</option>
                        </select>

                        <select id="filterJurusan" class="filter-select">
                            <option value="">Semua Jurusan</option>
                        </select>

                        <button type="button" id="btnExportExcel" class="btn-export">
                            <i class="bi bi-file-earmark-excel-fill"></i>
                            Export Excel
                            <button type="button" id="btnExportPDF" class="btn-export btn-export-pdf">
    <i class="bi bi-file-earmark-pdf-fill"></i>
    Export PDF
</button>
                        </button>

                    </div>
                </div>

                <!-- TABLE -->
                <div class="table-responsive">
                    <table class="table custom-table">
                        <thead>
                            <tr>
                                <th>No</th>
                                <th>NIS</th>
                                <th>Nama Siswa</th>
                                <th>Kelas</th>
                                <th>Jurusan</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>

                        <tbody id="tabelSiswa">
                            <tr>
                                <td colspan="6" class="text-center">
                                    Memuat data siswa...
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="table-footer">
                    <span id="jumlahData">Menampilkan 0 data</span>
                </div>

            </section>

            <footer class="page-footer">
                <p>© 2026 EduManage. Student Management System.</p>
            </footer>

        </div>
    </main>
</div>

<!-- MODAL TAMBAH / EDIT -->
<div class="modal fade" id="modalSiswa" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content custom-modal">

            <div class="modal-header">
                <div>
                    <h5 class="modal-title" id="judulModal">Tambah Siswa</h5>
                    <p class="modal-description">Lengkapi informasi siswa berikut.</p>
                </div>

                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <form id="formSiswa">
                <div class="modal-body">

                    <input type="hidden" id="id" name="id">

                    <div class="mb-3">
                        <label for="nis" class="form-label">NIS</label>
                        <input type="text" class="form-control" id="nis" name="nis"
                            placeholder="Masukkan NIS siswa" required>
                    </div>

                    <div class="mb-3">
                        <label for="nama" class="form-label">Nama Lengkap</label>
                        <input type="text" class="form-control" id="nama" name="nama"
                            placeholder="Masukkan nama siswa" required>
                    </div>

                    <div class="mb-3">
                        <label for="kelas" class="form-label">Kelas</label>
                        <input type="text" class="form-control" id="kelas" name="kelas"
                            placeholder="Contoh: XII RPL 2" required>
                    </div>

                    <div class="mb-3">
                        <label for="jurusan" class="form-label">Jurusan</label>
                        <input type="text" class="form-control" id="jurusan" name="jurusan"
                            placeholder="Contoh: RPL" required>
                    </div>

                </div>

                <div class="modal-footer">
                    <button type="button" class="btn btn-light" data-bs-dismiss="modal">
                        Batal
                    </button>

                    <button type="submit" class="btn-primary-custom">
                        <i class="bi bi-save"></i>
                        Simpan Data
                    </button>
                </div>
            </form>

        </div>
    </div>
</div>

<!-- NOTIFIKASI -->
<div class="toast-notification" id="notifikasi">
    <i class="bi bi-check-circle-fill"></i>
    <span id="pesanNotifikasi"></span>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.4/jspdf.plugin.autotable.min.js"></script>
<script src="js/script.js"></script>

</body>
</html>
