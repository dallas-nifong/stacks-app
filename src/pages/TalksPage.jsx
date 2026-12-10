import { useAppState } from "../state/appStateContext";
import { BOOKS } from "../data/books";
import { TALKS } from "../data/talks";
import StarRating from "../components/StarRating";

export default function TalksPage() {
  const { talkFilter, setTalkFilter, playingTalk, setPlayingTalk, talkLikes, setTalkLikes, animateIn, setSelectedBook, addToShelf, getBookShelf } = useAppState();
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>Talks</h1>
        <p style={{ fontSize: 15, color: "#777" }}>Video reviews from readers like you. Watch, discover, share.</p>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        {[
          { key: "all", label: "All Talks" },
          { key: "short", label: "Quick Takes (< 90s)" },
          { key: "long", label: "Deep Dives" },
          { key: "spoilerFree", label: "Spoiler Free" },
        ].map(f => (
          <button key={f.key} onClick={() => setTalkFilter(f.key)}
            style={{
              padding: "8px 18px", borderRadius: 10, border: talkFilter === f.key ? "1.5px solid #E8A838" : "1px solid #2a2a2a",
              background: talkFilter === f.key ? "rgba(232,168,56,0.12)" : "rgba(255,255,255,0.03)",
              color: talkFilter === f.key ? "#E8A838" : "#999", cursor: "pointer", fontSize: 13, fontWeight: 600, transition: "all 0.2s",
            }}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Record CTA */}
      <div style={{
        padding: "20px 24px", borderRadius: 16, marginBottom: 28,
        background: "linear-gradient(135deg, rgba(232,168,56,0.08), rgba(232,168,56,0.03))",
        border: "1px dashed rgba(232,168,56,0.3)", display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <p style={{ fontSize: 15, fontWeight: 700, color: "#f0f0f0", marginBottom: 4 }}>Share your take</p>
          <p style={{ fontSize: 13, color: "#888" }}>Record a quick review or deep dive on a book you've read</p>
        </div>
        <button style={{
          padding: "10px 24px", borderRadius: 10, border: "none",
          background: "linear-gradient(135deg, #E8A838, #D4912A)", color: "#121212",
          cursor: "pointer", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 8,
        }}>
          <span style={{ fontSize: 16 }}>●</span> Record a Talk
        </button>
      </div>

      {/* Talks Feed */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
        {TALKS
          .filter(t => {
            if (talkFilter === "short") return t.type === "short";
            if (talkFilter === "long") return t.type === "long";
            if (talkFilter === "spoilerFree") return t.spoilerFree;
            return true;
          })
          .map((talk, i) => {
            const book = BOOKS.find(b => b.id === talk.bookId);
            if (!book) return null;
            const isPlaying = playingTalk === talk.id;
            const liked = talkLikes[talk.id];
            return (
              <div key={talk.id} style={{
                borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #252525)",
                border: "1px solid #2a2a2a", overflow: "hidden", transition: "all 0.3s",
                animation: animateIn ? `fadeSlideUp 0.5s ease ${i * 0.06}s both` : "none",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#444"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                {/* Video Thumbnail Area */}
                <div
                  onClick={() => setPlayingTalk(isPlaying ? null : talk.id)}
                  style={{
                    position: "relative", aspectRatio: "16/9", cursor: "pointer",
                    background: `linear-gradient(135deg, ${talk.color}33, ${talk.color}11)`,
                    display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
                  }}>
                  {/* Book cover as background element */}
                  <img src={book.cover} alt="" style={{
                    position: "absolute", left: 16, bottom: -10, width: 70, height: 105,
                    objectFit: "cover", borderRadius: 6, boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
                    transform: "rotate(-6deg)", opacity: 0.9,
                  }} />

                  {/* Play button / wave animation */}
                  {isPlaying ? (
                    <div style={{ display: "flex", alignItems: "end", gap: 3, height: 32 }}>
                      {[0, 1, 2, 3, 4].map(n => (
                        <div key={n} style={{
                          width: 4, borderRadius: 2, background: "#E8A838",
                          animation: `pulse 0.8s ease ${n * 0.15}s infinite`,
                          height: `${12 + Math.random() * 20}px`,
                        }} />
                      ))}
                    </div>
                  ) : (
                    <div style={{
                      width: 52, height: 52, borderRadius: "50%",
                      background: "rgba(232,168,56,0.9)", display: "flex",
                      alignItems: "center", justifyContent: "center",
                      boxShadow: "0 4px 20px rgba(232,168,56,0.3)",
                      transition: "transform 0.2s",
                    }}>
                      <span style={{ fontSize: 20, marginLeft: 3, color: "#121212" }}>▶</span>
                    </div>
                  )}

                  {/* Duration badge */}
                  <span style={{
                    position: "absolute", bottom: 8, right: 8,
                    background: "rgba(0,0,0,0.7)", color: "#fff",
                    padding: "3px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600,
                    backdropFilter: "blur(4px)",
                  }}>{talk.duration}</span>

                  {/* Spoiler tag */}
                  {!talk.spoilerFree && (
                    <span style={{
                      position: "absolute", top: 8, left: 8,
                      background: "rgba(231,76,60,0.85)", color: "#fff",
                      padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700,
                      textTransform: "uppercase", letterSpacing: 0.5,
                    }}>Spoilers</span>
                  )}
                  {talk.spoilerFree && (
                    <span style={{
                      position: "absolute", top: 8, left: 8,
                      background: "rgba(39,174,96,0.85)", color: "#fff",
                      padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700,
                      textTransform: "uppercase", letterSpacing: 0.5,
                    }}>No Spoilers</span>
                  )}

                  {/* Type badge */}
                  <span style={{
                    position: "absolute", top: 8, right: 8,
                    background: talk.type === "short" ? "rgba(232,168,56,0.85)" : "rgba(91,163,217,0.85)",
                    color: "#fff", padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700,
                    textTransform: "uppercase", letterSpacing: 0.5,
                  }}>{talk.type === "short" ? "Quick Take" : "Deep Dive"}</span>
                </div>

                {/* Talk Info */}
                <div style={{ padding: "14px 16px" }}>
                  {/* User row */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: "50%",
                      background: `${talk.color}33`, display: "flex",
                      alignItems: "center", justifyContent: "center", fontSize: 14,
                    }}>{talk.avatar}</div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#ddd" }}>{talk.user}</span>
                    <span style={{ fontSize: 11, color: "#555" }}>·</span>
                    <span style={{ fontSize: 11, color: "#666" }}>{talk.timestamp}</span>
                    <div style={{ marginLeft: "auto" }}>
                      <StarRating rating={talk.rating} size={11} />
                    </div>
                  </div>

                  {/* Caption */}
                  <p style={{ fontSize: 13, color: "#bbb", lineHeight: 1.5, margin: "0 0 12px" }}>{talk.caption}</p>

                  {/* Book reference */}
                  <div
                    onClick={() => setSelectedBook(book)}
                    style={{
                      display: "flex", alignItems: "center", gap: 10, padding: "8px 12px",
                      borderRadius: 10, background: "rgba(255,255,255,0.03)",
                      border: "1px solid #2a2a2a", cursor: "pointer", transition: "border-color 0.2s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = "#E8A838"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "#2a2a2a"}
                  >
                    <img src={book.cover} alt={book.title} style={{ width: 28, height: 42, borderRadius: 4, objectFit: "cover" }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 12, fontWeight: 700, color: "#eee", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{book.title}</p>
                      <p style={{ fontSize: 11, color: "#777", margin: 0 }}>{book.author}</p>
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); addToShelf(book.id, "want"); }}
                      style={{
                        padding: "5px 12px", borderRadius: 6, border: "1px solid #E8A83855",
                        background: getBookShelf(book.id) ? "rgba(232,168,56,0.15)" : "transparent",
                        color: "#E8A838", cursor: "pointer", fontSize: 11, fontWeight: 700, flexShrink: 0,
                      }}>
                      {getBookShelf(book.id) ? "✓ Stacked" : "+ Stack"}
                    </button>
                  </div>

                  {/* Engagement row */}
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 12, paddingTop: 10, borderTop: "1px solid #222" }}>
                    <button
                      onClick={() => setTalkLikes(prev => ({ ...prev, [talk.id]: !prev[talk.id] }))}
                      style={{
                        display: "flex", alignItems: "center", gap: 5, background: "none", border: "none",
                        color: liked ? "#E8A838" : "#666", cursor: "pointer", fontSize: 13, fontWeight: 600,
                        transition: "color 0.2s",
                      }}>
                      <span style={{ fontSize: 15 }}>{liked ? "♥" : "♡"}</span>
                      {talk.likes + (liked ? 1 : 0)}
                    </button>
                    <button style={{
                      display: "flex", alignItems: "center", gap: 5, background: "none", border: "none",
                      color: "#666", cursor: "pointer", fontSize: 13, fontWeight: 600,
                    }}>
                      <span style={{ fontSize: 14 }}>💬</span> Reply
                    </button>
                    <button style={{
                      display: "flex", alignItems: "center", gap: 5, background: "none", border: "none",
                      color: "#666", cursor: "pointer", fontSize: 13, fontWeight: 600, marginLeft: "auto",
                    }}>
                      <span style={{ fontSize: 14 }}>↗</span> Share
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

