import React, { useEffect, useState } from "react";

const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const res = await fetch("/api/inventory");
        const data = await res.json();
        setInventory(data);
      } catch (err) {
        console.error("Error fetching inventory:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInventory();
  }, []);

  if (loading) return <p>Loading inventory...</p>;

  return (
    <div className="inventory-page">
      <h1>Inventory</h1>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Total Quantity</th>
            <th>Total Value (ETB)</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item) => (
            <tr key={item.id}>
              <td>{item.product_name}</td>
              <td>{item.total_quantity}</td>
              <td>{item.total_value.toLocaleString()} Birr</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Inventory;
