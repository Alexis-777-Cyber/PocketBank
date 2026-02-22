export default function SettingsModal({ isOpen, onClose, userName, setUserName, onReset }) {

  if (!isOpen) return null;
 // Ne rien afficher si la modale est fermée


  return (

<div className="modal-overlay">
   
   <div className="modal-content glass-card">
  
      <h2>Paramètres ⚙️</h2>
     
   
        <div className="setting-item">
    
      <label>Nom de l'utilisateur</label>
   
       <input 
       
     type="text" 

            value={userName} 
    
        onChange={(e) => setUserName(e.target.value)} 
          />
   
     </div>


        <div className="setting-item danger-zone">
 
         <label>Zone de danger</label>
     
     <button className="reset-btn" onClick={onReset}>
            Effacer toutes les transactions
          </button>
    
    </div>

   
     <button className="close-btn" onClick={onClose}>Fermer</button>

      </div>

    </div>

  );

}
