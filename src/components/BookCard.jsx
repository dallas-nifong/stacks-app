import { useAppState } from "../state/appStateContext";
import { SHELVES } from "../data/shelves";
import { READERS } from "../data/readers";
import StarRating from "./StarRating";

export default function BookCard({ book, index = 0, compact = false }) {
  const { getBookShelf, setSelectedBook, animateIn, followedReaders } = useAppState();
  const shelf = getBookShelf(book.id);
  return (
    <div
      onClick={() => setSelectedBook(book)}
      style={{
        cursor: "pointer",
        borderRadius: 12,
        background: "linear-gradient(145deg, #1e1e1e, #252525)",
        border: "1px solid #2a2a2a",
        overflow: "hidden",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        animation: animateIn ? `fadeSlideUp 0.5s ease ${index * 0.06}s both` : "none",
        position: "relative",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(232,168,56,0.1)"; e.currentTarget.style.borderColor = "#E8A838"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#2a2a2a"; }}
    >
      {shelf && (
        <div style={{ position: "absolute", top: 8, right: 8, background: shelf === "reading" ? "#E8A838" : shelf === "read" ? "#4CAF50" : shelf === "dnf" ? "#e74c3c" : "#2E75B6", color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 20, zIndex: 2, letterSpacing: 0.5, textTransform: "uppercase" }}>
          {SHELVES[shelf].split(" ").slice(0,2).join(" ")}
        </div>
      )}
      <div style={{ aspectRatio: "2/3", overflow: "hidden", position: "relative" }}>
        <img src={book.cover} alt={book.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }}
          onMouseEnter={e => e.target.style.transform = "scale(1.05)"} onMouseLeave={e => e.target.style.transform = "scale(1)"} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(transparent, rgba(0,0,0,0.85))" }} />
      </div>
      <div style={{ padding: compact ? "10px 12px" : "14px 16px" }}>
        <h3 style={{ margin: 0, fontSize: compact ? 13 : 14, fontWeight: 700, color: "#f0f0f0", lineHeight: 1.3, fontFamily: "'Playfair Display', Georgia, serif" }}>{book.title}</h3>
        <p style={{ margin: "4px 0 8px", fontSize: 12, color: "#888", fontWeight: 400 }}>{book.author}</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <StarRating rating={book.rating} size={13} />
          <span style={{ fontSize: 10, color: "#666", fontWeight: 500 }}>{book.pages}p</span>
        </div>
        {!compact && (
          <div style={{ display: "flex", gap: 4, marginTop: 8, flexWrap: "wrap" }}>
            {book.mood.map(m => (
              <span key={m} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 20, background: "rgba(232,168,56,0.12)", color: "#E8A838", fontWeight: 600 }}>{m}</span>
            ))}
          </div>
        )}
        {!compact && followedReaders.length > 0 && (() => {
          const trustedWhoRated = READERS.filter(r => followedReaders.includes(r.id) && r.ratings[book.id]);
          if (trustedWhoRated.length === 0) return null;
          const avgRating = trustedWhoRated.reduce((s, r) => s + r.ratings[book.id], 0) / trustedWhoRated.length;
          return (
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 10, paddingTop: 8, borderTop: "1px solid #2a2a2a" }}>
              <div style={{ display: "flex" }}>
                {trustedWhoRated.slice(0, 3).map((r, i) => (
                  <div key={r.id} style={{
                    width: 18, height: 18, borderRadius: "50%", background: `${r.color}33`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9,
                    border: "1.5px solid #1e1e1e", marginLeft: i > 0 ? -5 : 0, zIndex: 3 - i,
                  }}>{r.avatar}</div>
                ))}
              </div>
              <span style={{ fontSize: 10, color: "#999" }}>
                {trustedWhoRated.length === 1 ? `${trustedWhoRated[0].name} rated` : `${trustedWhoRated.length} trusted rated`}
              </span>
              <span style={{ fontSize: 10, fontWeight: 700, color: "#E8A838" }}>{avgRating.toFixed(1)}★</span>
            </div>
          );
        })()}
      </div>
    </div>
  );
}

