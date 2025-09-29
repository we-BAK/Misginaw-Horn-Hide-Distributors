import { useEffect, useState } from "react";

export default function SaleList() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    // TODO: fetch from Supabase
    setSales([
      { id: 1, buyer: "Enkutatash Bar", quantity: 10, price: 1500 },
      { id: 2, buyer: "Wakan Restaurant", quantity: 5, price: 1800 },
    ]);
  }, []);

  return (
    <div className="list">
      {sales.map((s) => (
        <div key={s.id} className="card">
          <h3>{s.buyer}</h3>
          <p>Qty: {s.quantity}</p>
          <p>Price: {s.price} Birr</p>
        </div>
      ))}
    </div>
  );
}
