import React from 'react';
import Collapsible from './collapsible';

const RecipeCard = ({ resep }) => {
    return (
        <div className="recipe-card">
            <h3>{resep.nama_resep}</h3>
            <p><strong>{resep.kategori}</strong> | {resep.kesulitan}</p>
            
            <Collapsible title="Lihat Bahan">
               <ul>
                 {JSON.parse(resep.bahan).map((b, i) => <li key={i}>{b}</li>)}
               </ul>
            </Collapsible>

            <Collapsible title="Langkah Memasak">
               <ol>
                 {JSON.parse(resep.langkah).map((l, i) => <li key={i}>{l}</li>)}
               </ol>
            </Collapsible>
        </div>
    );
};

export default RecipeCard;