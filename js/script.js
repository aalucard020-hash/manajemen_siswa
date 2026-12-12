
// ==========================================
// EUDMANAGE - MANAJEMEN SISWA
// SEARCH, FILTER, PAGINATION, DAN CRUD
// ==========================================

const formSiswa = document.getElementById("formSiswa");
const tabelSiswa = document.getElementById("tabelSiswa");
const modalElement = document.getElementById("modalSiswa");
const modalSiswa = new bootstrap.Modal(modalElement);

const inputCari = document.getElementById("cari");
const filterKelas = document.getElementById("filterKelas");
const filterJurusan = document.getElementById("filterJurusan");

let dataSiswa = [];
let dataTerfilter = [];
let halamanAktif = 1;
const dataPerHalaman = 5;

// ==========================================
// MEMBUAT AREA PAGINATION OTOMATIS
// ==========================================

let paginationWrapper = document.getElementById("paginationWrapper");

if (!paginationWrapper) {
    paginationWrapper = document.createElement("div");
    paginationWrapper.id = "paginationWrapper";
    paginationWrapper.className = "pagination-wrapper";

    paginationWrapper.innerHTML = `
        <span id="infoPagination" class="pagination-info">
            Menampilkan 0 data
        </span>
        <div id="pagination" class="pagination-controls"></div>
    `;

    const tableFooter = document.querySelector(".table-footer");
    const tableResponsive = document.querySelector(".table-responsive");

    if (tableFooter) {
        tableFooter.before(paginationWrapper);
    } else if (tableResponsive) {
        tableResponsive.after(paginationWrapper);
    }
}

const infoPagination = document.getElementById("infoPagination");
const pagination = document.getElementById("pagination");

// ==========================================
// NOTIFIKASI
// ==========================================

function tampilkanNotifikasi(pesan) {
    const notifikasi = document.getElementById("notifikasi");
    const pesanNotifikasi = document.getElementById("pesanNotifikasi");

    if (!notifikasi || !pesanNotifikasi) {
        alert(pesan);
        return;
    }

    pesanNotifikasi.textContent = pesan;
    notifikasi.classList.add("show");

    setTimeout(() => {
        notifikasi.classList.remove("show");
    }, 3000);
}

// ==========================================
// TANGGAL
// ==========================================

const tanggalSekarang = document.getElementById("tanggalSekarang");

if (tanggalSekarang) {
    tanggalSekarang.textContent = new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// ==========================================
// SIDEBAR RESPONSIVE
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("show");
    });
}

// ==========================================
// MENGAMBIL DATA SISWA
// ==========================================

async function ambilDataSiswa() {
    try {
        const response = await fetch("proses/tampil.php");

        if (!response.ok) {
            throw new Error("Gagal mengambil data dari server.");
        }

        const hasil = await response.json();

        if (hasil.status !== "success" || !Array.isArray(hasil.data)) {
            throw new Error(hasil.pesan || "Format data tidak sesuai.");
        }

        dataSiswa = hasil.data;

        perbaruiStatistik();
        perbaruiFilterOptions();
        prosesFilterDanPencarian();

    } catch (error) {
        console.error("Error:", error);

        tabelSiswa.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger py-4">
                    Gagal memuat data siswa.
                </td>
            </tr>
        `;
    }
}

// ==========================================
// STATISTIK
// ==========================================

function perbaruiStatistik() {
    document.getElementById("totalSiswa").textContent = dataSiswa.length;

    const daftarKelas = new Set(
        dataSiswa.map(siswa => siswa.kelas)
    );

    const daftarJurusan = new Set(
        dataSiswa.map(siswa => siswa.jurusan)
    );

    document.getElementById("totalKelas").textContent = daftarKelas.size;
    document.getElementById("totalJurusan").textContent = daftarJurusan.size;
}

// ==========================================
// FILTER OPTIONS OTOMATIS
// ==========================================

function perbaruiFilterOptions() {
    const kelasTerpilih = filterKelas.value;
    const jurusanTerpilih = filterJurusan.value;

    const daftarKelas = [...new Set(
        dataSiswa.map(siswa => siswa.kelas).filter(Boolean)
    )].sort();

    const daftarJurusan = [...new Set(
        dataSiswa.map(siswa => siswa.jurusan).filter(Boolean)
    )].sort();

    filterKelas.replaceChildren();

    const opsiSemuaKelas = document.createElement("option");
    opsiSemuaKelas.value = "";
    opsiSemuaKelas.textContent = "Semua Kelas";
    filterKelas.appendChild(opsiSemuaKelas);

    daftarKelas.forEach(kelas => {
        const option = document.createElement("option");
        option.value = kelas;
        option.textContent = kelas;
        filterKelas.appendChild(option);
    });

    filterJurusan.replaceChildren();

    const opsiSemuaJurusan = document.createElement("option");
    opsiSemuaJurusan.value = "";
    opsiSemuaJurusan.textContent = "Semua Jurusan";
    filterJurusan.appendChild(opsiSemuaJurusan);

    daftarJurusan.forEach(jurusan => {
        const option = document.createElement("option");
        option.value = jurusan;
        option.textContent = jurusan;
        filterJurusan.appendChild(option);
    });

    filterKelas.value = daftarKelas.includes(kelasTerpilih)
        ? kelasTerpilih : "";

    filterJurusan.value = daftarJurusan.includes(jurusanTerpilih)
        ? jurusanTerpilih : "";
}

// ==========================================
// FILTER DAN PENCARIAN
// ==========================================

function prosesFilterDanPencarian() {
    const kataKunci = inputCari.value.toLowerCase().trim();
    const kelasDipilih = filterKelas.value;
    const jurusanDipilih = filterJurusan.value;

    dataTerfilter = dataSiswa.filter(siswa => {
        const cocokPencarian =
            String(siswa.nis).toLowerCase().includes(kataKunci) ||
            String(siswa.nama).toLowerCase().includes(kataKunci) ||
            String(siswa.kelas).toLowerCase().includes(kataKunci) ||
            String(siswa.jurusan).toLowerCase().includes(kataKunci);

        const cocokKelas =
            kelasDipilih === "" || siswa.kelas === kelasDipilih;

        const cocokJurusan =
            jurusanDipilih === "" || siswa.jurusan === jurusanDipilih;

        return cocokPencarian && cocokKelas && cocokJurusan;
    });

    halamanAktif = 1;
    tampilkanHalaman();
}

// ==========================================
// MENAMPILKAN DATA PER HALAMAN
// ==========================================

function tampilkanHalaman() {
    const totalHalaman = Math.ceil(dataTerfilter.length / dataPerHalaman);

    if (totalHalaman > 0 && halamanAktif > totalHalaman) {
        halamanAktif = totalHalaman;
    }

    const mulai = (halamanAktif - 1) * dataPerHalaman;
    const dataHalaman = dataTerfilter.slice(
        mulai,
        mulai + dataPerHalaman
    );

    tampilkanSiswa(dataHalaman, mulai);
    tampilkanPagination(totalHalaman);

    const jumlahData = document.getElementById("jumlahData");

    if (jumlahData) {
        jumlahData.textContent =
            `Menampilkan ${dataTerfilter.length} dari ${dataSiswa.length} siswa`;
    }

    if (infoPagination) {
        if (dataTerfilter.length === 0) {
            infoPagination.textContent = "Tidak ada data siswa";
        } else {
            infoPagination.textContent =
                `Menampilkan ${mulai + 1}–${mulai + dataHalaman.length} dari ${dataTerfilter.length} data`;
        }
    }
}

// ==========================================
// MENAMPILKAN TABEL SISWA
// ==========================================

function tampilkanSiswa(data, nomorAwal) {
    tabelSiswa.replaceChildren();

    if (data.length === 0) {
        const baris = document.createElement("tr");
        const kolom = document.createElement("td");

        kolom.colSpan = 6;
        kolom.className = "text-center py-4";
        kolom.textContent = "Data siswa tidak ditemukan.";

        baris.appendChild(kolom);
        tabelSiswa.appendChild(baris);
        return;
    }

    data.forEach((siswa, index) => {
        const baris = document.createElement("tr");

        const nilai = [
            nomorAwal + index + 1,
            siswa.nis,
            siswa.nama,
            siswa.kelas,
            siswa.jurusan
        ];

        nilai.forEach(item => {
            const kolom = document.createElement("td");
            kolom.textContent = item ?? "-";
            baris.appendChild(kolom);
        });

        const kolomAksi = document.createElement("td");

        const tombolEdit = document.createElement("button");
        tombolEdit.type = "button";
        tombolEdit.className = "btn btn-sm btn-outline-primary me-1 btn-edit";
        tombolEdit.dataset.id = siswa.id;
        tombolEdit.innerHTML = '<i class="bi bi-pencil-square"></i>';

        const tombolHapus = document.createElement("button");
        tombolHapus.type = "button";
        tombolHapus.className = "btn btn-sm btn-outline-danger btn-hapus";
        tombolHapus.dataset.id = siswa.id;
        tombolHapus.innerHTML = '<i class="bi bi-trash"></i>';

        kolomAksi.append(tombolEdit, tombolHapus);
        baris.appendChild(kolomAksi);

        tabelSiswa.appendChild(baris);
    });
}

// ==========================================
// PAGINATION
// ==========================================

function tampilkanPagination(totalHalaman) {
    pagination.replaceChildren();

    if (totalHalaman <= 1) {
        return;
    }

    function buatTombol(teks, halaman, aktif = false, disabled = false) {
        const tombol = document.createElement("button");

        tombol.type = "button";
        tombol.textContent = teks;
        tombol.disabled = disabled;

        if (aktif) {
            tombol.classList.add("active");
        }

        tombol.addEventListener("click", () => {
            halamanAktif = halaman;
            tampilkanHalaman();
        });

        pagination.appendChild(tombol);
    }

    buatTombol("‹", halamanAktif - 1, false, halamanAktif === 1);

    for (let i = 1; i <= totalHalaman; i++) {
        buatTombol(i, i, i === halamanAktif);
    }

    buatTombol("›", halamanAktif + 1, false, halamanAktif === totalHalaman);
}

// ==========================================
// EVENT FILTER DAN SEARCH
// ==========================================

inputCari.addEventListener("input", prosesFilterDanPencarian);

filterKelas.addEventListener("change", prosesFilterDanPencarian);

filterJurusan.addEventListener("change", prosesFilterDanPencarian);

// ==========================================
// RESET FORM
// ==========================================

function resetForm() {
    formSiswa.reset();
    document.getElementById("id").value = "";
}

// ==========================================
// TOMBOL TAMBAH SISWA
// ==========================================

document.getElementById("btnTambah").addEventListener("click", () => {
    resetForm();

    document.getElementById("judulModal").textContent = "Tambah Siswa";

    modalSiswa.show();
});

// ==========================================
// TAMBAH DAN EDIT SISWA
// ==========================================

formSiswa.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("id").value;

    const url = id
        ? "proses/edit.php"
        : "proses/tambah.php";

    const formData = new FormData(formSiswa);

    try {
        const response = await fetch(url, {
            method: "POST",
            body: formData
        });

        const hasil = await response.json();

        if (hasil.status === "success") {
            modalSiswa.hide();
            resetForm();

            inputCari.value = "";
            filterKelas.value = "";
            filterJurusan.value = "";

            await ambilDataSiswa();

            tampilkanNotifikasi(
                hasil.message || hasil.pesan || "Data berhasil disimpan."
            );
        } else {
            tampilkanNotifikasi(
                hasil.message || hasil.pesan || "Gagal menyimpan data."
            );
        }

    } catch (error) {
        console.error("Error:", error);
        tampilkanNotifikasi("Terjadi kesalahan pada server.");
    }
});

// ==========================================
// EDIT DAN HAPUS SISWA
// ==========================================

tabelSiswa.addEventListener("click", async function(event) {
    const tombolEdit = event.target.closest(".btn-edit");
    const tombolHapus = event.target.closest(".btn-hapus");

    // EDIT
    if (tombolEdit) {
        const id = tombolEdit.dataset.id;

        const siswa = dataSiswa.find(item => item.id == id);

        if (!siswa) {
            tampilkanNotifikasi("Data siswa tidak ditemukan.");
            return;
        }

        document.getElementById("id").value = siswa.id;
        document.getElementById("nis").value = siswa.nis;
        document.getElementById("nama").value = siswa.nama;
        document.getElementById("kelas").value = siswa.kelas;
        document.getElementById("jurusan").value = siswa.jurusan;

        document.getElementById("judulModal").textContent = "Edit Siswa";

        modalSiswa.show();
    }

    // HAPUS
    if (tombolHapus) {
        const id = tombolHapus.dataset.id;

        const konfirmasi = confirm(
            "Apakah kamu yakin ingin menghapus data siswa ini?"
        );

        if (!konfirmasi) return;

        const formData = new FormData();
        formData.append("id", id);

        try {
            const response = await fetch("proses/hapus.php", {
                method: "POST",
                body: formData
            });

            const hasil = await response.json();

            if (hasil.status === "success") {
                await ambilDataSiswa();

                tampilkanNotifikasi(
                    hasil.message || hasil.pesan || "Data berhasil dihapus."
                );
            } else {
                tampilkanNotifikasi(
                    hasil.message || hasil.pesan || "Gagal menghapus data."
                );
            }

        } catch (error) {
            console.error("Error:", error);
            tampilkanNotifikasi("Terjadi kesalahan pada server.");
        }
    }
});

// ==========================================
// RESET FORM SAAT MODAL DITUTUP
// ==========================================

modalElement.addEventListener("hidden.bs.modal", resetForm);

// ==========================================
// JALANKAN APLIKASI
// ==========================================

ambilDataSiswa();

// ==========================================
// EXPORT DATA SISWA KE EXCEL (CSV)
// ==========================================

document.getElementById("btnExportExcel").addEventListener("click", function () {

    if (dataTerfilter.length === 0) {
        tampilkanNotifikasi("Tidak ada data untuk diexport.");
        return;
    }

    let csv = "\uFEFF";

    csv += "No,NIS,Nama Siswa,Kelas,Jurusan\n";

    dataTerfilter.forEach((siswa, index) => {

        const baris = [
            index + 1,
            siswa.nis,
            siswa.nama,
            siswa.kelas,
            siswa.jurusan
        ].map(nilai => {
            const teks = String(nilai ?? "").replace(/"/g, '""');
            return `"${teks}"`;
        });

        csv += baris.join(",") + "\n";
    });

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "data_siswa.csv";

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    tampilkanNotifikasi("Data siswa berhasil diexport.");
});

// ==========================================
// EXPORT DATA SISWA KE PDF
// ==========================================

document.getElementById("btnExportPDF").addEventListener("click", function () {

    if (dataTerfilter.length === 0) {
        tampilkanNotifikasi("Tidak ada data untuk diexport.");
        return;
    }

    if (!window.jspdf || !window.jspdf.jsPDF) {
        tampilkanNotifikasi("Library PDF belum berhasil dimuat.");
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("LAPORAN DATA SISWA", 14, 20);

    doc.setFontSize(10);
    doc.text(
        "Tanggal: " + new Date().toLocaleDateString("id-ID"),
        14,
        28
    );

    doc.text(
        "Jumlah siswa: " + dataTerfilter.length,
        14,
        34
    );

    const barisData = dataTerfilter.map((siswa, index) => [
        index + 1,
        siswa.nis,
        siswa.nama,
        siswa.kelas,
        siswa.jurusan
    ]);

    doc.autoTable({
        startY: 42,
        head: [[
            "No",
            "NIS",
            "Nama Siswa",
            "Kelas",
            "Jurusan"
        ]],
        body: barisData,
        theme: "grid",
        styles: {
            fontSize: 9,
            cellPadding: 3
        },
        headStyles: {
            fillColor: [81, 70, 229]
        }
    });

    doc.save("laporan_data_siswa.pdf");

    tampilkanNotifikasi("PDF berhasil dibuat.");
});
