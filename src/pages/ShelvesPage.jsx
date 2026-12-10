import { useNavigate } from "react-router";
import { useAppState } from "../state/appStateContext";
import { BOOKS } from "../data/books";
import { SHELVES } from "../data/shelves";
import BookCard from "../components/BookCard";

export default function ShelvesPage() {
  const { userBooks, totalBooks } = useAppState();
  const navigate = useNavigate();
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>My Shelves</h1>
        <p style={{ fontSize: 15, color: "#777" }}>Your personal library, organized your way.</p>
      </div>

      {totalBooks === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 20px", color: "#555" }}>
          <p style={{ fontSize: 56, marginBottom: 16 }}>📚</p>
          <p style={{ fontSize: 20, fontWeight: 700, color: "#888", marginBottom: 8 }}>Your shelves are empty</p>
          <p style={{ fontSize: 14, color: "#555", marginBottom: 24 }}>Head over to Discover to start building your stack</p>
          <button onClick={() => navigate("/discover")}
            style={{ padding: "12px 28px", borderRadius: 10, border: "none", background: "linear-gradient(135deg, #E8A838, #D4912A)", color: "#121212", cursor: "pointer", fontSize: 14, fontWeight: 700 }}>
            Discover Books
          </button>
        </div>
      ) : (
        Object.entries(SHELVES).map(([key, label]) => {
          const books = (userBooks[key] || []).map(id => BOOKS.find(b => b.id === id)).filter(Boolean);
          if (books.length === 0) return null;
          return (
            <div key={key} style={{ marginBottom: 36 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <h2 style={{ fontSize: 20, fontWeight: 700, color: "#f0f0f0", fontFamily: "'Playfair Display', serif" }}>{label}</h2>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#E8A838", background: "rgba(232,168,56,0.12)", padding: "2px 10px", borderRadius: 20 }}>{books.length}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 16 }}>
                {books.map((book, i) => <BookCard key={book.id} book={book} index={i} compact />)}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

