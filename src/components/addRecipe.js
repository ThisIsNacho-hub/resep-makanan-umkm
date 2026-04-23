import React, { useState } from 'react';

const AddRecipe = ({ isOpen, onClose }) => {
    /* State untuk input dasar */
    const [nama, setNama] = useState('');
    const [kategori, setKategori] = useState('Makanan Utama');
    const [kesulitan, setKesulitan] = useState('Mudah');

    /* State untuk Dynamic Form Field (Poin 6) */
    const [bahan, setBahan] = useState(['']); 
    const [langkah, setLangkah] = useState(['']);

    /* Fungsi menambah field input dinamis */
    const tambahField = (setter, currentArray) => {
        setter([...currentArray, '']);
    };

    /* Fungsi mengubah nilai field spesifik */
    const handleInputChange = (index, value, setter, currentArray) => {
        const newArray = [...currentArray];
        newArray[index] = value;
        setter(newArray);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        /* 1. Validasi minimal 1 bahan & langkah (Poin 7) */
        /* Filter array untuk membuang input yang kosong/spasi saja */
        const bahanValid = bahan.filter(b => b.trim() !== '');
        const langkahValid = langkah.filter(l => l.trim() !== '');

        if (bahanValid.length < 1 || langkahValid.length < 1) {
            alert("Gagal: Minimal harus ada 1 bahan dan 1 langkah!");
            return;
        }

        /* 2. Konfirmasi sebelum submit (Poin 9)  */
        if (!window.confirm("Apakah anda yakin ingin menyimpan resep ini?")) return;

        const dataResep = {
            nama_resep: nama,
            kategori,
            kesulitan,
            bahan: bahanValid,
            langkah: langkahValid
        };

        try {
            const response = await fetch('http://localhost:3000/api/resepUMKM', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dataResep)
            });

            const result = await response.json();

            if (response.ok) {
                alert("Sukses: " + result.message); /* Feedback sukses (Poin 9) */
                onClose(); /* Tutup form */
            } else {
                alert("Gagal: " + result.message); /* Feedback gagal */
            }
        } catch (error) {
            alert("Terjadi kesalahan koneksi ke server.");
        }
    };

    if (!isOpen) return null; /* Tidak menampilkan apa - apa bila tidak "open" */

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Tambah Resep Nusantara</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Nama Resep" value={nama} onChange={(e) => setNama(e.target.value)} required />
                    
                    <select value={kategori} onChange={(e) => setKategori(e.target.value)}>
                        <option value="Makanan Utama">Makanan Utama</option>
                        <option value="Camilan">Camilan</option>
                        <option value="Minuman">Minuman</option>
                    </select>

                    <div className="dynamic-section">
                        <h4>Bahan-bahan:</h4>
                        {bahan.map((b, index) => (
                            <input key={index} type="text" value={b} onChange={(e) => handleInputChange(index, e.target.value, setBahan, bahan)} placeholder={`Bahan ke-${index + 1}`} />
                        ))}
                        <button type="button" onClick={() => tambahField(setBahan, bahan)}>+ Tambah Bahan</button>
                    </div>

                    <div className="dynamic-section">
                        <h4>Langkah Memasak:</h4>
                        {langkah.map((l, index) => (
                            <input key={index} type="text" value={l} onChange={(e) => handleInputChange(index, e.target.value, setLangkah, langkah)} placeholder={`Langkah ke-${index + 1}`} />
                        ))}
                        <button type="button" onClick={() => tambahField(setLangkah, langkah)}>+ Tambah Langkah</button>
                    </div>

                    <div className="modal-actions">
                        <button type="submit" className="btn-save">Simpan Resep</button>
                        <button type="button" onClick={onClose} className="btn-cancel">Batal</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddRecipe;