import React, { useState, useRef } from 'react';

import { CATEGORIES } from '../hooks/useFinance';


export default function TransactionList({ transactions, onDelete, onImport }) {

  const [search, setSearch] = useState('');

  const [filterDate, setFilterDate] = useState('');

  const fileInputRef = useRef(null);


  // Filtrage des transactions

  const filtered = transactions.filter(t => {

const matchesSearch = t.text.toLowerCase().includes(search.toLowerCase());
 
   const dateStr = new Date(t.id).toISOString().split('T')[0];

    const matchesDate = filterDate ? dateStr.includes(filterDate) : true;

    return matchesSearch && matchesDate;

  });


  // Logique d'importation du fichier texte

  const handleImport = (event) => {

    const file = event.target.files[0];

    if (!file) return;


    const reader = new FileReader();

    reader.onload = (e) => {
 
     try {
 
       const importedData = JSON.parse(e.target.result);

        if (Array.isArray(importedData)) {
 
         onImport(importedData);
  
        alert("Importation réussie !");
    
    }

      } catch (err) {
   
     alert("Erreur : Le fichier n'est pas un format PocketBank valide.");

      }

    };

    reader.readAsText(file);

  };


  const handleExport = () => {
 
   const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(transactions));
    const downloadAnchorNode = document.createElement('a');

    downloadAnchorNode.setAttribute("href", dataStr);

    downloadAnchorNode.setAttribute("download", "pocketbank_export.json");

    downloadAnchorNode.click();

  };


  return (
   
 <div className="history-container">
  
    <div className="search-container" style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
        <input 
      
    className="search-input" 

          placeholder="🔍 Rechercher une opération..." 
     
     onChange={e => setSearch(e.target.value)} 
        />
    
    <input 
 
         type="month" 
 
         className="date-filter" 
 
         onChange={e => setFilterDate(e.target.value)} 
        />
    
    
        <div style={{ display: 'flex', gap: '10px' }}>
      
    <button onClick={handleExport} className="export-btn">Exporter</button>
     
     
          {/* Bouton Importer discret qui déclenche l'input caché */}
      
    <button onClick={() => fileInputRef.current.click()} className="import-btn">Importer</button>
          <input 
  
          type="file" 
 
           ref={fileInputRef} 
 
           style={{ display: 'none' }} 
    
        accept=".json" 
  
          onChange={handleImport} 
          />
    
    </div>
  
    </div>


      <ul style={{ listStyle: 'none', padding: 0 }}>
   
     {filtered.map((t) => (
      
    <li key={t.id} className="transaction-item">
   
         <div className="info-block">
             
 <strong>{CATEGORIES[t.category]?.icon || '✨'} {t.text}</strong>

              <span className="date-text">{new Date(t.id).toLocaleDateString()}</span>
     
       </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
      
        <span style={{ fontWeight: 'bold', color: t.type === 'income' ? '#10b981' : '#ef4444' }}>
          
      {t.type === 'income' ? '+' : '-'} {t.amount.toLocaleString()} $
              </span>
        
      <button onClick={() => onDelete(t.id)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '1.2rem' }}>×</button>
     
       </div>

          </li>
   
     ))}
  
    </ul>

    </div>

  );

}
