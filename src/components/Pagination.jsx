// src/components/Pagination.jsx
import "../styles/Pagination.css";

export default function Pagination({
  page,
  totalPages,
  onPageChange,
  limit,
  setLimit,
}) {
  const pages = [];
  const start = Math.max(1, page - 3);
  const end = Math.min(totalPages, page + 3);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="pagination">
      <div className="left">
        <label>
          Show
          <select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              onPageChange(1);
            }}
          >
            {[10, 25, 50, 100].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          / page
        </label>
      </div>

      <div className="center">
        <button onClick={() => onPageChange(1)} disabled={page === 1}>
          « First
        </button>
        <button onClick={() => onPageChange(page - 1)} disabled={page === 1}>
          ‹ Prev
        </button>

        {start > 1 && <span className="ellipse">…</span>}

        {pages.map((p) => (
          <button
            key={p}
            className={p === page ? "active" : ""}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ))}

        {end < totalPages && <span className="ellipse">…</span>}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
        >
          Next ›
        </button>
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={page === totalPages}
        >
          Last »
        </button>
      </div>
      <div className="right" />
    </div>
  );
}
