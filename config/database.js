const mysql = require('mysql2');

// Membuat koneksi ke database (Poin 13)
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'resep_nusantara',
    port: 3307 // Sesuaikan dengan perubahan port yang kamu lakukan di XAMPP
});

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

db.connect((err) => {
    if (err) {
        // Jika MySQL mati, pesan ini akan muncul di terminal
        console.error('Koneksi database gagal: MySQL mungkin belum menyala.');
        return;
    }
    console.log('Berhasil terhubung ke database MySQL.');
});

module.exports = db;