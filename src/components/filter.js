import React from 'react';

const Filter = ({ setFilterKategori, setFilterKesulitan }) => {
    return (
        <div className="filter-section">
            <select onChange={(e) => setFilterKategori(e.target.value)}>
                <option value="Semua">Semua Kategori</option>
                <option value="Makanan Utama">Makanan Utama</option>
                <option value="Camilan">Camilan</option>
                <option value="Minuman">Minuman</option>
            </select>

            <select onChange={(e) => setFilterKesulitan(e.target.value)}>
                <option value="Semua">Semua Kesulitan</option>
                <option value="Mudah">Mudah</option>
                <option value="Sedang">Sedang</option>
                <option value="Sulit">Sulit</option>
            </select>
        </div>
    );
};

export default Filter;