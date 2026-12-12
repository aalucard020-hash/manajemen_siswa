
<?php
require_once "../koneksi.php";

header("Content-Type: application/json");

$query = mysqli_query(
    $conn,
    "SELECT * FROM siswa ORDER BY id DESC"
);

if (!$query) {
    http_response_code(500);

    echo json_encode([
        "status" => "error",
        "pesan" => "Gagal mengambil data siswa."
    ]);

    exit;
}

$data = [];

while ($row = mysqli_fetch_assoc($query)) {
    $data[] = $row;
}

echo json_encode([
    "status" => "success",
    "data" => $data
]);
?>
