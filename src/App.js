import React, { useState, useEffect } from 'react';
import Collapsible from './components/collapsible';
import AddRecipe from './components/addRecipe';
import RecipeCard from './components/recipeCard';
import Filter from './components/filter';
import './index.css';

const dummyData = [
  {
    id: 1,
    nama_resep: "Rendang Daging Sapi",
    kategori: "Makanan Utama",
    kesulitan: "Sulit",
    gambar: "https://images.unsplash.com/photo-1601389082552-2b5d49646944?q=80&w=500",
    deskripsi: "Masakan khas Minang yang kaya rempah."
  },
  {
    id: 2,
    nama_resep: "Sate Ayam Madura",
    kategori: "Makanan Utama",
    kesulitan: "Mudah",
    gambar: "https://images.unsplash.com/photo-1529502669403-c073b74fcefb?q=80&w=500",
    deskripsi: "Sate ayam dengan bumbu kacang kental."
  }
];

function App() {
  const [showModal, setShowModal] = useState(false);
  const [recipes, setRecipes] = useState(dummyData); //Menggunakan data dummy
  
  // State untuk Filter (Poin 4 & 8)
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [filterKesulitan, setFilterKesulitan] = useState('Semua');

  // Fungsi mengambil data dari Backend (Poin 10)
  const fetchRecipes = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/resepUMKM');
      const data = await response.json();
      setRecipes(data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  // Logika Filter Reaktif (Poin 8)
  const filteredRecipes = recipes.filter(resep => {
    const filteredRecipes = recipes || [];
    const matchKategori = filterKategori === 'Semua' || resep.kategori === filterKategori;
    const matchKesulitan = filterKesulitan === 'Semua' || resep.kesulitan === filterKesulitan;
    return matchKategori && matchKesulitan;
  });

  
  return (
    <div className="App">
      <header className="App-header">
        <h1>Resep Makanan Nusantara UMKM</h1>
      
        {/* 1. Komponen Filter */}
        <Filter 
          setFilterKategori={setFilterKategori} 
          setFilterKesulitan={setFilterKesulitan} 
        />
      
        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Tambah Resep
        </button>
      </header>

      <main>
        <h2>Daftar Resep</h2>
        <div className="recipe-grid">
          {/* 2. Perbaikan kurung pada Mapping */}
          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((resep) => (
              <RecipeCard key={resep.id} resep={resep} />
            ))
          ) : (
            <p>Resep tidak ditemukan...</p>
          )}
        </div>
      </main>

      {/* 3. Modal Tambah Resep */}
      {showModal && (
        <AddRecipe 
          setShowModal={setShowModal} 
          fetchRecipes={fetchRecipes} 
        />
      )}
    </div>
  );
}

export default App;