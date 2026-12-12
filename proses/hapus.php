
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

if (!$id || $id <= 0) {
    echo json_encode([
        "status" => "error",
        "pesan" => "ID siswa tidak valid."
    ]);
    exit;
}

$stmt = mysqli_prepare(
    $conn,
    "DELETE FROM siswa WHERE id = ?"
);

mysqli_stmt_bind_param($stmt, "i", $id);

if (mysqli_stmt_execute($stmt)) {
    if (mysqli_stmt_affected_rows($stmt) > 0) {
        echo json_encode([
            "status" => "success",
            "pesan" => "Data siswa berhasil dihapus."
        ]);
    } else {
        echo json_encode([
            "status" => "error",
            "pesan" => "Data siswa tidak ditemukan."
        ]);
    }
} else {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "pesan" => "Gagal menghapus data siswa."
    ]);
}

mysqli_stmt_close($stmt);
?>
