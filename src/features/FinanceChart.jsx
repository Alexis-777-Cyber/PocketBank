import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";


export default function FinanceChart({ income, expense }) {

  const data = [
    { name: "Revenus", value: income },

{ name: "Dépenses", value: expense },
  ];

  const COLORS = ["#10b981", "#ef4444"];
 // Vert et Rouge


  return (
   
 <div style={{ width: "100%", height: 200 }}>
 
     <ResponsiveContainer>
 
       <PieChart>

          <Pie data={data} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
            {data.map((entry, index) => (

              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
 
           ))}
 
         </Pie>
    
      <Tooltip />
    
    </PieChart>
  
    </ResponsiveContainer>

    </div>

  );

}
