import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // TODO: fetch from Supabase
    setProducts([
      { id: 1, name: "Bull - Type A", quantity: 50, price: 1500 },
      { id: 2, name: "Bull - Type B", quantity: 30, price: 1800 },
    ]);
  }, []);

  return (
    <div className="list">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
