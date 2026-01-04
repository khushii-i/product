import { useEffect, useState } from "react";

export default function ProductForm({ products, setProducts, editItem, setEditItem }) {
  const [form, setForm] = useState({ name: "", price: "", category: "", stock: "", description: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (editItem) {
      
      setForm({
        name: editItem.name || "",
        price: editItem.price ? editItem.price.toString() : "",
        category: editItem.category || "",
        stock: editItem.stock ? editItem.stock.toString() : "",
        description: editItem.description || "",
      });
      setError("");
    }
  }, [editItem]);

  const submit = () => {
    
    if (!form.name.trim() || !form.price.toString().trim() || !form.category.trim()) {
      setError("Name, Price & Category are required");
      return;
    }

    const productData = {
      ...form,
      price: Number(form.price),
      stock: form.stock ? Number(form.stock) : 0, 
    };

    if (editItem) {
      setProducts(products.map(p => (p.id === editItem.id ? { ...productData, id: editItem.id } : p)));
      setEditItem(null);
    } else {
      setProducts([...products, { ...productData, id: Date.now() }]);
    }

    setForm({ name: "", price: "", category: "", stock: "", description: "" });
    setError("");
  };

  return (
    <div className="form">
      <h3>{editItem ? "Edit Product" : "Add Product"}</h3>
      {error && <p className="error">{error}</p>}

      <input placeholder="Name*" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input type="number" placeholder="Price*" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
      <input placeholder="Category*" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
      <input type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
      <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />

      <button onClick={submit}>{editItem ? "Update" : "Add"}</button>
    </div>
  );
}
