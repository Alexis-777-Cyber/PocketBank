import React, { useState } from 'react';

import { CATEGORIES } from '../hooks/useFinance';


export default function TransactionForm({ onAdd }) {

  const [data, setData] = useState({ text: '', amount: '', type: 'expense', category: 'autre' });


  const handleSubmit = (e) => {
 
   e.preventDefault();

if (!data.text || !data.amount) return;

    onAdd({ ...data, id: Date.now(), amount: Number(data.amount) });

    setData({ text: '', amount: '', type: 'expense', category: 'autre' });

  };


  return (
  
  <form className="glass-form" onSubmit={handleSubmit}>
  
    <input type="text" placeholder="Libellé (ex: Loyer)" value={data.text} onChange={e => setData({...data, text: e.target.value})} />
      <input type="number" placeholder="Montant" value={data.amount} onChange={e => setData({...data, amount: e.target.value})} />
   
   
      <select value={data.category} onChange={e => setData({...data, category: e.target.value})}>
        {Object.entries(CATEGORIES).map(([key, cat]) => (
 
         <option key={key} value={key}>{cat.icon} {cat.label}</option>
    
    ))}
 
     </select>


      <select value={data.type} onChange={e => setData({...data, type: e.target.value})}>
 
       <option value="expense">Dépense</option>
   
     <option value="income">Revenu</option>
   
   </select>

      <button type="submit">Ajouter</button>

    </form>

  );

}
