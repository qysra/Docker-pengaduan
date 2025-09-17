<?php
date_default_timezone_set('Asia/Jakarta');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nama = $_POST['fullName'] ?? 'Tidak ada data';
    $email = $_POST['email'] ?? 'Tidak ada data';
    $pesan = $_POST['message'] ?? 'Tidak ada data';
    $waktu = date('Y-m-d H:i:s');

    $data = "Nama Lengkap    : $nama\n";
    $data .= "Email Aktif       : $email\n";
    $data .= "Waktu Pengiriman  : $waktu\n";
    $data .= "Isi Pengaduan     : $pesan\n";
    $data .= "=======================================\n\n"; // Menambahkan pemisah

    file_put_contents('pengaduan.txt', $data, FILE_APPEND | LOCK_EX);

    http_response_code(200);
    echo "Pengaduan berhasil dikirim!";
} else {
    http_response_code(405);
    echo "Metode request tidak diizinkan.";
}
?>
