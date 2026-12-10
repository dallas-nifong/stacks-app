import { useNavigate } from "react-router";
import { useAppState } from "../state/appStateContext";
import { BOOKS } from "../data/books";
import { READERS } from "../data/readers";
import { TALKS } from "../data/talks";

export default function TrustedVoicesPage() {
  const { followedReaders, setFollowedReaders, showToast, animateIn, setSelectedBook } = useAppState();
  const navigate = useNavigate();
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>Trusted Voices</h1>
        <p style={{ fontSize: 15, color: "#777" }}>Readers who share your taste. Their picks shape your Discover feed.</p>
      </div>

      {/* How it works */}
      <div style={{
        padding: "20px 24px", borderRadius: 16, marginBottom: 28,
        background: "linear-gradient(135deg, rgba(91,163,217,0.06), rgba(91,163,217,0.02))",
        border: "1px solid rgba(91,163,217,0.15)",
      }}>
        <p style={{ fontSize: 14, color: "#bbb", lineHeight: 1.7, margin: 0 }}>
          <span style={{ color: "#5BA3D9", fontWeight: 700 }}>How Taste Matching works:</span> Stacks analyzes how you and other readers rate the same books. The higher the match score, the more likely you'll love their recommendations. When you trust a voice, their ratings influence your Discover page and their Talks appear first in your feed.
        </p>
      </div>

      {/* Following summary */}
      {followedReaders.length > 0 && (
        <div style={{ marginBottom: 28 }}>
          <p style={{ fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>Your Trusted Circle ({followedReaders.length})</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {followedReaders.map(rid => {
              const r = READERS.find(x => x.id === rid);
              if (!r) return null;
              return (
                <div key={r.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px 6px 8px", borderRadius: 20, background: `${r.color}15`, border: `1px solid ${r.color}33` }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: `${r.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>{r.avatar}</div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#ddd" }}>{r.name}</span>
                  <span style={{ fontSize: 10, color: "#E8A838", fontWeight: 700 }}>{r.matchScore}%</span>
                  <button onClick={() => setFollowedReaders(prev => prev.filter(id => id !== r.id))}
                    style={{ background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: 14, padding: 0, marginLeft: 2 }}>×</button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Reader Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
        {READERS
          .sort((a, b) => b.matchScore - a.matchScore)
          .map((reader, i) => {
            const isFollowed = followedReaders.includes(reader.id);
            const readerTalks = TALKS.filter(t => t.user === reader.id);
            return (
              <div key={reader.id} style={{
                borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #252525)",
                border: isFollowed ? `1px solid ${reader.color}55` : "1px solid #2a2a2a",
                overflow: "hidden", transition: "all 0.3s",
                animation: animateIn ? `fadeSlideUp 0.5s ease ${i * 0.05}s both` : "none",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = reader.color; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = isFollowed ? `${reader.color}55` : "#2a2a2a"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                {/* Match Score Banner */}
                <div style={{
                  padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between",
                  background: `linear-gradient(90deg, ${reader.color}15, transparent)`,
                  borderBottom: "1px solid #2a2a2a",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 11, color: "#888", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Taste Match</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 80, height: 6, background: "#2a2a2a", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{
                        height: "100%", borderRadius: 3, transition: "width 0.6s ease",
                        width: `${reader.matchScore}%`,
                        background: reader.matchScore >= 90 ? "#27AE60" : reader.matchScore >= 80 ? "#E8A838" : reader.matchScore >= 70 ? "#F39C12" : "#E74C3C",
                      }} />
                    </div>
                    <span style={{
                      fontSize: 16, fontWeight: 800, fontFamily: "'Playfair Display', serif",
                      color: reader.matchScore >= 90 ? "#27AE60" : reader.matchScore >= 80 ? "#E8A838" : reader.matchScore >= 70 ? "#F39C12" : "#E74C3C",
                    }}>{reader.matchScore}%</span>
                  </div>
                </div>

                <div style={{ padding: "16px 18px" }}>
                  {/* Profile row */}
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: "50%",
                      background: `${reader.color}25`, border: `2px solid ${reader.color}44`,
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
                    }}>{reader.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 16, fontWeight: 700, color: "#f0f0f0" }}>{reader.name}</span>
                        <span style={{ fontSize: 11, color: "#666" }}>@{reader.id}</span>
                      </div>
                      <span style={{ fontSize: 12, color: "#888" }}>{reader.booksRead} books read</span>
                    </div>
                    <button
                      onClick={() => {
                        setFollowedReaders(prev =>
                          prev.includes(reader.id)
                            ? prev.filter(id => id !== reader.id)
                            : [...prev, reader.id]
                        );
                        showToast(isFollowed ? `Removed ${reader.name} from trusted voices` : `Added ${reader.name} to trusted voices`);
                      }}
                      style={{
                        padding: "8px 18px", borderRadius: 10, border: "none",
                        background: isFollowed ? `${reader.color}25` : "linear-gradient(135deg, #E8A838, #D4912A)",
                        color: isFollowed ? reader.color : "#121212",
                        cursor: "pointer", fontSize: 12, fontWeight: 700, transition: "all 0.2s",
                      }}
                    >
                      {isFollowed ? "✓ Trusted" : "Trust"}
                    </button>
                  </div>

                  {/* Bio */}
                  <p style={{ fontSize: 13, color: "#999", lineHeight: 1.5, margin: "0 0 14px" }}>{reader.bio}</p>

                  {/* Top genres */}
                  <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
                    {reader.topGenres.map(g => (
                      <span key={g} style={{ fontSize: 10, padding: "3px 10px", borderRadius: 20, background: "rgba(255,255,255,0.04)", color: "#888", fontWeight: 600 }}>{g}</span>
                    ))}
                  </div>

                  {/* Books they've rated that you might like */}
                  <div style={{ marginBottom: 10 }}>
                    <p style={{ fontSize: 10, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Their Top Rated</p>
                    <div style={{ display: "flex", gap: 6 }}>
                      {Object.entries(reader.ratings)
                        .sort((a, b) => b[1] - a[1])
                        .slice(0, 5)
                        .map(([bookId, rating]) => {
                          const book = BOOKS.find(b => b.id === parseInt(bookId));
                          if (!book) return null;
                          return (
                            <div key={bookId} onClick={() => setSelectedBook(book)} style={{ cursor: "pointer", position: "relative" }}
                              title={`${book.title} — ${rating}★`}>
                              <img src={book.cover} alt={book.title} style={{
                                width: 40, height: 60, borderRadius: 4, objectFit: "cover",
                                border: "1px solid #333", transition: "transform 0.2s",
                              }}
                                onMouseEnter={e => e.target.style.transform = "scale(1.1)"}
                                onMouseLeave={e => e.target.style.transform = "scale(1)"} />
                              <span style={{
                                position: "absolute", bottom: -4, right: -4,
                                background: "#1a1a1a", border: "1px solid #333",
                                borderRadius: 6, padding: "1px 4px", fontSize: 9, fontWeight: 700, color: "#E8A838",
                              }}>{rating}★</span>
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  {/* Recent talks count */}
                  {readerTalks.length > 0 && (
                    <div style={{ paddingTop: 10, borderTop: "1px solid #222", display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 12, color: "#666" }}>▶</span>
                      <span style={{ fontSize: 12, color: "#888" }}>{readerTalks.length} Talk{readerTalks.length > 1 ? "s" : ""}</span>
                      <button onClick={() => navigate("/talks")} style={{ marginLeft: "auto", background: "none", border: "none", color: "#E8A838", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                        Watch →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

