
<?php
require_once "../koneksi.php";

header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);

    echo json_encode([
        "status" => "error",
        "pesan" => "Metode tidak diizinkan."
    ]);

    exit;
}

$nis = trim($_POST["nis"] ?? "");
$nama = trim($_POST["nama"] ?? "");
$kelas = trim($_POST["kelas"] ?? "");
$jurusan = trim($_POST["jurusan"] ?? "");

if (
    $nis === "" ||
    $nama === "" ||
    $kelas === "" ||
    $jurusan === ""
) {
    echo json_encode([
        "status" => "error",
        "pesan" => "Semua kolom wajib diisi."
    ]);

    exit;
}

$stmt = mysqli_prepare(
    $conn,
    "INSERT INTO siswa (nis, nama, kelas, jurusan)
     VALUES (?, ?, ?, ?)"
);

mysqli_stmt_bind_param(
    $stmt,
    "ssss",
    $nis,
    $nama,
    $kelas,
    $jurusan
);

if (mysqli_stmt_execute($stmt)) {

    echo json_encode([
        "status" => "success",
        "pesan" => "Data siswa berhasil ditambahkan."
    ]);

} else {

    if (mysqli_stmt_errno($stmt) === 1062) {

        echo json_encode([
            "status" => "error",
            "pesan" => "NIS sudah digunakan."
        ]);

    } else {

        http_response_code(500);

        echo json_encode([
            "status" => "error",
            "pesan" => "Gagal menambahkan data siswa."
        ]);
    }
}

mysqli_stmt_close($stmt);
?>
