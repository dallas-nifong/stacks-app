import { useAppState } from "../state/appStateContext";
import { BOOKS, MOODS, GENRES } from "../data/books";
import BookCard from "../components/BookCard";

export default function DiscoverPage() {
  const { moodFilter, setMoodFilter, genreFilter, setGenreFilter, searchQuery, setSearchQuery } = useAppState();

const filteredBooks = BOOKS.filter(b => {
  if (moodFilter && !b.mood.includes(moodFilter)) return false;
  if (genreFilter && b.genre !== genreFilter) return false;
  if (searchQuery && !b.title.toLowerCase().includes(searchQuery.toLowerCase()) && !b.author.toLowerCase().includes(searchQuery.toLowerCase())) return false;
  return true;
});

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>Discover</h1>
        <p style={{ fontSize: 15, color: "#777" }}>Find your next favorite book by mood, genre, or vibe.</p>
      </div>

      {/* Search */}
      <div style={{ position: "relative", marginBottom: 24 }}>
        <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search books or authors..."
          style={{ width: "100%", padding: "14px 20px 14px 48px", borderRadius: 14, border: "1px solid #2a2a2a", background: "#1a1a1a", color: "#e0e0e0", fontSize: 15, outline: "none", transition: "border-color 0.2s", fontFamily: "'DM Sans', sans-serif" }}
          onFocus={e => e.target.style.borderColor = "#E8A838"} onBlur={e => e.target.style.borderColor = "#2a2a2a"} />
        <span style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", fontSize: 18, color: "#555" }}>⌕</span>
      </div>

      {/* Mood Filters */}
      <div style={{ marginBottom: 12 }}>
        <p style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10 }}>Filter by Mood</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {MOODS.map(mood => (
            <button key={mood} onClick={() => setMoodFilter(moodFilter === mood ? null : mood)}
              style={{
                padding: "6px 16px", borderRadius: 20, border: moodFilter === mood ? "1.5px solid #E8A838" : "1px solid #2a2a2a",
                background: moodFilter === mood ? "rgba(232,168,56,0.12)" : "rgba(255,255,255,0.03)",
                color: moodFilter === mood ? "#E8A838" : "#999", cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all 0.2s",
              }}>
              {mood}
            </button>
          ))}
        </div>
      </div>

      {/* Genre Filters */}
      <div style={{ marginBottom: 28 }}>
        <p style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10 }}>Filter by Genre</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {GENRES.map(genre => (
            <button key={genre} onClick={() => setGenreFilter(genreFilter === genre ? null : genre)}
              style={{
                padding: "6px 16px", borderRadius: 20, border: genreFilter === genre ? "1.5px solid #5BA3D9" : "1px solid #2a2a2a",
                background: genreFilter === genre ? "rgba(91,163,217,0.12)" : "rgba(255,255,255,0.03)",
                color: genreFilter === genre ? "#5BA3D9" : "#999", cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all 0.2s",
              }}>
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Book Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: 20 }}>
        {filteredBooks.map((book, i) => <BookCard key={book.id} book={book} index={i} />)}
      </div>
      {filteredBooks.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 20px", color: "#555" }}>
          <p style={{ fontSize: 40, marginBottom: 12 }}>📖</p>
          <p style={{ fontSize: 16, fontWeight: 600 }}>No books match your filters</p>
          <p style={{ fontSize: 13, color: "#444", marginTop: 4 }}>Try adjusting your mood or genre selection</p>
        </div>
      )}
    </div>
  );
}

