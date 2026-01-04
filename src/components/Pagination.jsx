export default function Pagination({ total, page, setPage }) {
  return (
    <div className="pagination">
      {[...Array(total)].map((_, i) => (
        <button key={i} onClick={() => setPage(i + 1)} className={page === i + 1 ? "active" : ""}>
          {i + 1}
        </button>
      ))}
    </div>
  );
}
