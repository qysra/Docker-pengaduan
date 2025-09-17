// Alamat tujuan untuk Formspree dan nomor WhatsApp
const formspreeUrl = 'https://formspree.io/f/xdkggyrg';
const whatsappNumber = '6288213213078'; // Ganti 08 menjadi 62

// Fungsi untuk menangani pengiriman form
function sendTo(destination) {
    const form = document.getElementById('complaintForm');
    
    // Memastikan form sudah valid (semua input wajib diisi)
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const name = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    switch (destination) {
        case 'server':
            // Logika untuk mengirim ke server lokal
            // Cek ketersediaan server sebelum mengirim
            fetch('/submit.php', { method: 'HEAD', mode: 'no-cors' })
                .then(response => {
                    // Jika server terdeteksi online, kirim form
                    form.action = '/submit.php';
                    form.method = 'POST';
                    form.submit();
                })
                .catch(error => {
                    // Jika server tidak dapat dihubungi
                    alert("Server tidak online, silakan pilih opsi lain.");
                });
            break;

        case 'whatsapp':
            // Logika untuk mengirim ke WhatsApp
            const waText = `Halo, saya ingin menyampaikan pengaduan.
Nama Lengkap: ${name}
Email Aktif: ${email}
Isi Pesan:
${message}`;
            const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`;
            window.open(waUrl, '_blank');
            break;

        case 'formspree':
            // Logika untuk mengirim ke Formspree
            form.action = formspreeUrl;
            form.method = 'POST';
            form.submit();
            break;
    }
}