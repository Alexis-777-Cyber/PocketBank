import { useState, useEffect } from 'react';


export const CATEGORIES = {

  loyer: { label: 'Loyer', icon: '🏠' },

  nourriture: { label: 'Nourriture', icon: '🍔' },

  salaire: { label: 'Salaire', icon: '💰' },

  transport: { label: 'Transport', icon: '🚗' },

  loisirs: { label: 'Loisirs', icon: '🎮' },

  sante: { label: 'Santé', icon: '🏥' },

  shopping: { label: 'Shopping', icon: '🛍️' },

  cadeau: { label: 'Cadeau', icon: '🎁' },

  abonnement: { label: 'Abonnement', icon: '📺' },

  autre: { label: 'Autre', icon: '✨' }
};


export function useFinance() {

  const [transactions, setTransactions] = useState(() => {

try {
  
    const saved = localStorage.getItem('pocketbank_data');

      return saved ? JSON.parse(saved) : [];
  
  } catch (e) {
  
    return [];
 // En cas d'erreur de lecture, on repart à zéro

    }

  });


  useEffect(() => {

    localStorage.setItem('pocketbank_data', JSON.stringify(transactions));

  }, [transactions]);


  const addTransaction = (t) => setTransactions([t, ...transactions]);

  const deleteTransaction = (id) => setTransactions(transactions.filter(t => t.id !== id));


  // Calculs automatiques pour les cartes

  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const balance = income - expense;


  return { transactions, balance, income, expense, addTransaction, deleteTransaction };

}
