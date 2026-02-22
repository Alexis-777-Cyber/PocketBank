export default function Navbar({ onOpenSettings, userName }) {

  return (
 
   <nav className="navbar glass-card">

      <div className="logo">POCKETBANK 💳</div>

      <div className="nav-links">
     
   <span className="active">Tableau de bord</span>
   
     <span>Statistiques</span>
  
      {/* On ajoute l'événement au clic ici */}
   
     <span onClick={onOpenSettings} className="settings-link">Paramètres</span>

      </div>

      <div className="user-profile">
  
      <span>{userName}</span>
   
   </div>

    </nav>

  );

}
