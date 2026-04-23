const database = require('../config/database');

/* 1. Fungsi untuk mengambil semua resep (GET /resepUMKM) */
const getAllRecipes = (req, res) => {
    const query = "SELECT * FROM recipes";
    
    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
};

/* 2. Fungsi untuk menambah resep baru (POST /resepUMKM) */
const createRecipe = (req, res) => {
    const { nama_resep, kategori, kesulitan, bahan, langkah } = req.body;

    /* Data bahan & langkah dikirim sebagai array dari frontend, */
    /* Mengubah menjadi string JSON agar bisa disimpan di satu kolom database. */
    const query = "INSERT INTO recipes (nama_resep, kategori, kesulitan, bahan, langkah) VALUES (?, ?, ?, ?, ?)";
    const values = [
        nama_resep, 
        kategori, 
        kesulitan, 
        JSON.stringify(bahan), 
        JSON.stringify(langkah)
    ];

    db.query(query, values, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        // Poin 9: Memberikan feedback sukses
        res.status(201).json({ 
            message: "Resep Nusantara berhasil ditambahkan!", 
            id: result.insertId 
        });
    });
};

module.exports = {
    getAllRecipes,
    createRecipe
};