import { useAppState } from "../state/appStateContext";
import { SHELVES } from "../data/shelves";
import StarRating from "./StarRating";

export default function BookModal({ book, onClose }) {
  const { getBookShelf, readingProgress, setReadingProgress, userRatings, setUserRatings, addToShelf, removeFromShelf } = useAppState();
  const shelf = getBookShelf(book.id);
  const progress = readingProgress[book.id] || 0;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(12px)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, animation: "fadeIn 0.25s ease" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "linear-gradient(160deg, #1a1a1a, #222)", borderRadius: 20, maxWidth: 700, width: "100%", maxHeight: "90vh", overflow: "auto", border: "1px solid #333", animation: "scaleIn 0.3s ease" }}>
        <div style={{ display: "flex", gap: 24, padding: 28 }}>
          <img src={book.cover} alt={book.title} style={{ width: 180, borderRadius: 10, boxShadow: "0 8px 30px rgba(0,0,0,0.5)", flexShrink: 0, objectFit: "cover", aspectRatio: "2/3" }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ margin: 0, fontSize: 26, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", lineHeight: 1.2 }}>{book.title}</h2>
            <p style={{ margin: "6px 0 12px", fontSize: 15, color: "#999" }}>by {book.author}</p>
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
              <span style={{ padding: "4px 12px", borderRadius: 20, background: "rgba(46,117,182,0.15)", color: "#5BA3D9", fontSize: 12, fontWeight: 600 }}>{book.genre}</span>
              {book.mood.map(m => (
                <span key={m} style={{ padding: "4px 12px", borderRadius: 20, background: "rgba(232,168,56,0.12)", color: "#E8A838", fontSize: 12, fontWeight: 600 }}>{m}</span>
              ))}
              <span style={{ padding: "4px 12px", borderRadius: 20, background: "rgba(255,255,255,0.06)", color: "#aaa", fontSize: 12 }}>{book.pages} pages</span>
            </div>
            <p style={{ fontSize: 14, color: "#bbb", lineHeight: 1.7, margin: "0 0 20px" }}>{book.synopsis}</p>
            <div style={{ marginBottom: 16 }}>
              <p style={{ fontSize: 12, color: "#777", marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Community Rating</p>
              <StarRating rating={book.rating} size={20} />
            </div>
            <div style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 12, color: "#777", marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Your Rating</p>
              <StarRating rating={userRatings[book.id] || 0} size={22} interactive onRate={r => setUserRatings(prev => ({ ...prev, [book.id]: r }))} />
            </div>
            {shelf === "reading" && (
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: "#777", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Progress</span>
                  <span style={{ fontSize: 12, color: "#E8A838", fontWeight: 600 }}>{progress} / {book.pages} pages</span>
                </div>
                <div style={{ position: "relative", height: 8, background: "#2a2a2a", borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${(progress / book.pages) * 100}%`, background: "linear-gradient(90deg, #E8A838, #F0C060)", borderRadius: 4, transition: "width 0.4s ease" }} />
                </div>
                <input type="range" min={0} max={book.pages} value={progress}
                  onChange={e => setReadingProgress(prev => ({ ...prev, [book.id]: parseInt(e.target.value) }))}
                  style={{ width: "100%", marginTop: 8, accentColor: "#E8A838" }} />
              </div>
            )}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {Object.entries(SHELVES).map(([key, label]) => (
                <button key={key} onClick={() => addToShelf(book.id, key)}
                  style={{
                    padding: "8px 16px", borderRadius: 8, border: shelf === key ? "2px solid #E8A838" : "1px solid #444",
                    background: shelf === key ? "rgba(232,168,56,0.15)" : "rgba(255,255,255,0.04)",
                    color: shelf === key ? "#E8A838" : "#ccc", cursor: "pointer", fontSize: 13, fontWeight: 600,
                    transition: "all 0.2s",
                  }}
                >{label}</button>
              ))}
              {shelf && (
                <button onClick={() => removeFromShelf(book.id)}
                  style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #e74c3c33", background: "rgba(231,76,60,0.08)", color: "#e74c3c", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

