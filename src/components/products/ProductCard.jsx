export default function ProductCard({ product }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>Qty: {product.quantity}</p>
      <p>Price: {product.price} Birr</p>
    </div>
  );
}
