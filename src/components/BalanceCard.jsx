export default function BalanceCard({ title, amount, type }) {

  return (
  
  <div className={`card ${type}`}>
 
     <p style={{ textTransform: 'uppercase', opacity: 0.6, fontSize: '0.75rem', marginBottom: '10px' }}>
        {title}
      </p>
 
     <h3>{amount.toLocaleString()} $</h3>

</div>

  );

}
