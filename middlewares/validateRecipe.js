const validateRecipe = (req, res, next) => {
    const { bahan, langkah } = req.body;

    /* Memastikan bahan dan langkah adalah array dan tidak kosong */
    if (!bahan || !Array.isArray(bahan) || bahan.length < 1 || 
        !langkah || !Array.isArray(langkah) || langkah.length < 1) {
        return res.status(400).json({ 
            message: "Validasi Gagal: Minimal harus ada 1 bahan dan 1 langkah!" 
        });
    }
    next(); /* Lanjut ke controller jika valid */

    module.exports = validateRecipe;
};

