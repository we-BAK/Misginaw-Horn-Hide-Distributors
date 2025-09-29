// // src/components/ProductForm.jsx
// import { useState } from "react";

// export default function ProductForm() {
//   const [form, setForm] = useState({
//     product_name: "",
//     quantity: "",
//     price: "",
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     await fetch("/api/products", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });
//     alert("Product registered!");
//     setForm({ product_name: "", quantity: "", price: "" });
//   };

//   return (
//     <form className="form" onSubmit={handleSubmit}>
//       <h3>Register New Product</h3>
//       <input
//         type="text"
//         placeholder="Product Name"
//         value={form.product_name}
//         onChange={(e) => setForm({ ...form, product_name: e.target.value })}
//         required
//       />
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

export default function ProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    price: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Product:", formData);
    // TODO: connect with Supabase backend
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Product Name" onChange={handleChange} />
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
      <button type="submit">Add Product</button>
    </form>
  );
}
