import { useState } from "react";
import { productsData } from "./data/Product";
import { useDebounce } from "./hooks/useDebounce";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import ProductCard from "./components/ProductCard";
import Pagination from "./components/Pagination";

export default function App() {
  const [products, setProducts] = useState(productsData);
  const [editItem, setEditItem] = useState(null);
  const [view, setView] = useState("table");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);
  const [page, setPage] = useState(1);

  const perPage = 4;
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / perPage);
  const data = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="container">
      <h2>Product Manager</h2>

      <input placeholder="Search product..." value={search} onChange={e => setSearch(e.target.value)} />

      <div className="toggle">
        <button
    className={view === "table" ? "active" : ""}
    onClick={() => setView("table")}
  >
    List View
  </button>

  <button
    className={view === "card" ? "active" : ""}
    onClick={() => setView("card")}
  >
    Card View
  </button>
      </div>

      <ProductForm
        products={products}
        setProducts={setProducts}
        editItem={editItem}
        setEditItem={setEditItem}
      />

      {view === "table"
        ? <ProductTable products={data} onEdit={setEditItem} />
        : <ProductCard products={data} onEdit={setEditItem} />}

      <Pagination total={totalPages} page={page} setPage={setPage} />
    </div>
  );
}
