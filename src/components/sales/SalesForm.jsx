// // src/components/SalesForm.jsx
// import { useState, useEffect } from "react";
// import { buyers } from "../../Data/buyersData";

// export default function SalesForm() {
//   const [products, setProducts] = useState([]);
//   const [form, setForm] = useState({
//     product_id: "",
//     buyer_name: "",
//     quantity: "",
//     price: "",
//   });

//   useEffect(() => {
//     fetch("/api/products")
//       .then((res) => res.json())
//       .then(setProducts);
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     await fetch("/api/sales", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });
//     alert("Sale recorded!");
//     setForm({ product_id: "", buyer_name: "", quantity: "", price: "" });
//   };

//   return (
//     <form className="form" onSubmit={handleSubmit}>
//       <h3>Record Sale</h3>
//       <select
//         value={form.product_id}
//         onChange={(e) => setForm({ ...form, product_id: e.target.value })}
//         required
//       >
//         <option value="">Select Product</option>
//         {products.map((p) => (
//           <option key={p.id} value={p.id}>
//             {p.product_name}
//           </option>
//         ))}
//       </select>
//       <select
//         value={form.buyer_name}
//         onChange={(e) => setForm({ ...form, buyer_name: e.target.value })}
//         required
//       >
//         <option value="">Select Buyer</option>
//         {buyers.map((b) => (
//           <option key={b} value={b}>
//             {b}
//           </option>
//         ))}
//       </select>
//       <input
//         type="number"
//         placeholder="Quantity"
//         value={form.quantity}
//         onChange={(e) => setForm({ ...form, quantity: e.target.value })}
//         required
//       />
//       <input
//         type="number"
//         placeholder="Price per unit (Birr)"
//         value={form.price}
//         onChange={(e) => setForm({ ...form, price: e.target.value })}
//         required
//       />
//       <button type="submit">Save</button>
//     </form>
//   );
// }


import { useState } from "react";

export default function SaleForm() {
  const [formData, setFormData] = useState({
    buyer: "",
    quantity: "",
    price: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Sale:", formData);
    // TODO: connect with Supabase backend
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="buyer" placeholder="Buyer Name" onChange={handleChange} />
      <input
        name="quantity"
        type="number"
        placeholder="Quantity"
        onChange={handleChange}
      />
      <input
        name="price"
        type="number"
        placeholder="Price"
        onChange={handleChange}
      />
      <button type="submit">Record Sale</button>
    </form>
  );
}
