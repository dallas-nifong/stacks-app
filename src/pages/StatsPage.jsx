import { useAppState } from "../state/appStateContext";
import { BOOKS } from "../data/books";

export default function StatsPage() {
  const { userBooks, userRatings, totalBooks, totalPages, readCount, animateIn } = useAppState();
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>Reading Stats</h1>
        <p style={{ fontSize: 15, color: "#777" }}>Your reading journey at a glance.</p>
      </div>

      {/* Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 36 }}>
        {[
          { label: "Books Tracked", value: totalBooks, icon: "📚" },
          { label: "Books Read", value: readCount, icon: "✓" },
          { label: "Total Pages", value: totalPages.toLocaleString(), icon: "📄" },
          { label: "Books Rated", value: Object.keys(userRatings).length, icon: "★" },
        ].map((stat, i) => (
          <div key={i} style={{
            padding: 24, borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #232323)", border: "1px solid #2a2a2a",
            animation: animateIn ? `fadeSlideUp 0.5s ease ${i * 0.1}s both` : "none",
          }}>
            <span style={{ fontSize: 28 }}>{stat.icon}</span>
            <p style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', serif", margin: "8px 0 4px" }}>{stat.value}</p>
            <p style={{ fontSize: 12, color: "#777", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Genre Breakdown */}
      <div style={{ padding: 28, borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #232323)", border: "1px solid #2a2a2a", marginBottom: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "#f0f0f0", marginBottom: 20, fontFamily: "'Playfair Display', serif" }}>Genre Breakdown</h3>
        {totalBooks === 0 ? (
          <p style={{ color: "#555", fontSize: 14 }}>Add books to your shelves to see genre stats</p>
        ) : (
          (() => {
            const genreCounts = {};
            Object.values(userBooks).flat().forEach(id => {
              const b = BOOKS.find(book => book.id === id);
              if (b) genreCounts[b.genre] = (genreCounts[b.genre] || 0) + 1;
            });
            const maxCount = Math.max(...Object.values(genreCounts));
            const colors = { "Fiction": "#E8A838", "Fantasy": "#9B59B6", "Sci-Fi": "#3498DB", "Literary Fiction": "#1ABC9C", "Horror": "#E74C3C" };
            return Object.entries(genreCounts).sort((a, b) => b[1] - a[1]).map(([genre, count]) => (
              <div key={genre} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <span style={{ fontSize: 13, color: "#bbb", width: 120, flexShrink: 0, fontWeight: 500 }}>{genre}</span>
                <div style={{ flex: 1, height: 24, background: "#1a1a1a", borderRadius: 6, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${(count / maxCount) * 100}%`, background: colors[genre] || "#E8A838", borderRadius: 6, transition: "width 0.6s ease", display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 8 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>{count}</span>
                  </div>
                </div>
              </div>
            ));
          })()
        )}
      </div>

      {/* Mood Map */}
      <div style={{ padding: 28, borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #232323)", border: "1px solid #2a2a2a" }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "#f0f0f0", marginBottom: 20, fontFamily: "'Playfair Display', serif" }}>Your Mood Map</h3>
        {totalBooks === 0 ? (
          <p style={{ color: "#555", fontSize: 14 }}>Add books to your shelves to see your reading mood profile</p>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {(() => {
              const moodCounts = {};
              Object.values(userBooks).flat().forEach(id => {
                const b = BOOKS.find(book => book.id === id);
                if (b) b.mood.forEach(m => moodCounts[m] = (moodCounts[m] || 0) + 1);
              });
              const maxMood = Math.max(...Object.values(moodCounts));
              return Object.entries(moodCounts).sort((a, b) => b[1] - a[1]).map(([mood, count]) => (
                <div key={mood} style={{
                  padding: "10px 20px", borderRadius: 12, background: `rgba(232, 168, 56, ${0.05 + (count / maxMood) * 0.2})`,
                  border: `1px solid rgba(232, 168, 56, ${0.1 + (count / maxMood) * 0.3})`,
                  textAlign: "center",
                }}>
                  <p style={{ fontSize: 20, fontWeight: 800, color: "#E8A838", fontFamily: "'Playfair Display', serif" }}>{count}</p>
                  <p style={{ fontSize: 11, color: "#999", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{mood}</p>
                </div>
              ));
            })()}
          </div>
        )}
      </div>
    </div>
  );
}

