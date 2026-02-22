import { useState } from "react";

import "./App.css";

import { useFinance } from "./hooks/useFinance";

import Navbar from "./components/Navbar";

import BalanceCard from "./components/BalanceCard";

import TransactionForm from "./features/TransactionForm";

import TransactionList from "./features/TransactionList";

import SettingsModal from "./components/SettingsModal";


function App() {

  // On récupère les données et les fonctions globales

  const { 
    transactions, 
    balance, 
    income, 
    expense, 
    addTransaction, 
    deleteTransaction,
    setTransactions 
// Assure-toi que ton hook useFinance exporte aussi setTransactions

  } = useFinance();

  
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [userName, setUserName] = useState("Alexis Admin");


  // Fonction pour gérer l'importation massive de données

  const handleImportData = (newData) => {

    if (window.confirm("L'importation va remplacer vos données actuelles. Continuer ?")) {

      localStorage.setItem('pocketbank_data', JSON.stringify(newData));

      window.location.reload(); // Redémarrage propre pour charger les nouvelles données
    }

  };


  const resetData = () => {

if(window.confirm("Voulez-vous vraiment tout effacer ?")) {

      localStorage.removeItem("pocketbank_data");

      window.location.reload();

    }

  };


  return (

    <div className="dashboard-container">
  
    <Navbar onOpenSettings={() => setIsModalOpen(true)} userName={userName} />
   
   
      <h1>POCKETBANK 💳</h1>

  
    <div className="balance-grid">
 
       <BalanceCard title="Solde Actuel" amount={balance} type="main-balance" />
  
      <BalanceCard title="Revenus" amount={income} type="income" />
  
      <BalanceCard title="Dépenses" amount={expense} type="expense" />

      </div>

 
     <main className="content" style={{ width: '100%' }}>
    
    <TransactionForm onAdd={addTransaction} />
  
      
        {/* On passe la fonction handleImportData à la liste */}

        <TransactionList 
         
 transactions={transactions} 
 
         onDelete={deleteTransaction} 
  
        onImport={handleImportData} 
        />
    
  </main>


      <SettingsModal 
  
      isOpen={isModalOpen} 
 
       onClose={() => setIsModalOpen(false)}
       
 userName={userName}
   
     setUserName={setUserName}

        onReset={resetData}
      />
 
   </div>

  );

}


export default App;
