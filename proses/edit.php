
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

$id = filter_input(INPUT_POST, "id", FILTER_VALIDATE_INT);
$nis = trim($_POST["nis"] ?? "");
$nama = trim($_POST["nama"] ?? "");
$kelas = trim($_POST["kelas"] ?? "");
$jurusan = trim($_POST["jurusan"] ?? "");

if (!$id || $id <= 0 || $nis === "" || $nama === "" ||
    $kelas === "" || $jurusan === "") {
    echo json_encode([
        "status" => "error",
        "pesan" => "Data tidak lengkap atau ID tidak valid."
    ]);
    exit;
}

$stmt = mysqli_prepare(
    $conn,
    "UPDATE siswa SET nis = ?, nama = ?, kelas = ?, jurusan = ? WHERE id = ?"
);

mysqli_stmt_bind_param(
    $stmt,
    "ssssi",
    $nis,
    $nama,
    $kelas,
    $jurusan,
    $id
);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode([
        "status" => "success",
        "pesan" => "Data siswa berhasil diperbarui."
    ]);
} else {
    if (mysqli_stmt_errno($stmt) === 1062) {
        echo json_encode([
            "status" => "error",
            "pesan" => "NIS sudah digunakan siswa lain."
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            "status" => "error",
            "pesan" => "Gagal memperbarui data."
        ]);
    }
}

mysqli_stmt_close($stmt);
?>
