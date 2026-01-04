export default function ProductCard({ products, onEdit }) {
  return (
    <div className="grid">
      {products.map(p => (
        <div className="card" key={p.id}>
          <h4>{p.name}</h4>
          <p>₹{p.price}</p>
          <p>{p.category}</p>
          <button onClick={() => onEdit(p)}>Edit</button>
        </div>
      ))}
    </div>
  );
}
