import { Navigate, useNavigate, useParams } from "react-router";
import { useAppState } from "../state/appStateContext";
import { BOOKS } from "../data/books";
import { READERS } from "../data/readers";
import { CLUBS } from "../data/clubs";

export default function ClubDetailPage() {
  const { joinedClubs, setJoinedClubs, showToast, userProfile } = useAppState();
  const navigate = useNavigate();
  const { clubId } = useParams();
  const activeClub = CLUBS.find(c => String(c.id) === clubId);
  if (!activeClub) return <Navigate to="/clubs" replace />;
  const book = BOOKS.find(b => b.id === activeClub.bookId);
  const host = READERS.find(r => r.id === activeClub.host);
  const isJoined = joinedClubs.includes(activeClub.id);
  if (!book || !host) return null;
  return (
    <div>
      {/* Back button */}
      <button onClick={() => navigate("/clubs")} style={{
        display: "flex", alignItems: "center", gap: 6, background: "none", border: "none",
        color: "#888", cursor: "pointer", fontSize: 13, fontWeight: 600, marginBottom: 20, padding: 0,
      }}
        onMouseEnter={e => e.currentTarget.style.color = "#E8A838"}
        onMouseLeave={e => e.currentTarget.style.color = "#888"}
      >← Back to clubs</button>

      {/* Club header */}
      <div style={{ display: "flex", gap: 20, marginBottom: 32 }}>
        <img src={book.cover} alt={book.title} style={{ width: 100, height: 150, borderRadius: 10, objectFit: "cover", boxShadow: "0 6px 24px rgba(0,0,0,0.5)", flexShrink: 0 }} />
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 30, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", margin: 0 }}>{activeClub.name}</h1>
            {!activeClub.isPublic && <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 10, background: "rgba(255,255,255,0.06)", color: "#888", fontWeight: 600, textTransform: "uppercase" }}>Private</span>}
          </div>
          <p style={{ fontSize: 14, color: "#999", margin: "4px 0 10px" }}>
            Reading <span style={{ color: "#bbb", fontWeight: 600 }}>{book.title}</span> by {book.author}
          </p>
          <p style={{ fontSize: 13, color: "#777", lineHeight: 1.6, margin: "0 0 14px" }}>{activeClub.desc}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: `${host.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>{host.avatar}</div>
              <span style={{ fontSize: 12, color: "#999" }}>Hosted by <span style={{ color: "#ddd", fontWeight: 600 }}>{host.name}</span></span>
            </div>
            <span style={{ color: "#333" }}>·</span>
            <span style={{ fontSize: 12, color: "#888" }}>{activeClub.members.length + 1} members</span>
            {!isJoined && (
              <button onClick={() => { setJoinedClubs(prev => [...prev, activeClub.id]); showToast(`Joined ${activeClub.name}!`); }}
                style={{ padding: "6px 16px", borderRadius: 8, border: "none", background: "linear-gradient(135deg, #E8A838, #D4912A)", color: "#121212", cursor: "pointer", fontSize: 12, fontWeight: 700, marginLeft: 4 }}>
                Join Club
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Chapter-by-chapter discussions */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {activeClub.chapters.map((chapter, ci) => {
          const hasComments = chapter.comments.length > 0;
          const isFuture = !hasComments && ci > 0 && activeClub.chapters[ci - 1].comments.length === 0;
          return (
            <div key={ci} style={{
              borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #252525)",
              border: `1px solid ${hasComments ? '#2a2a2a' : '#222'}`,
              overflow: "hidden", opacity: isFuture ? 0.5 : 1,
            }}>
              {/* Chapter header */}
              <div style={{
                padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between",
                background: hasComments ? `${activeClub.color}08` : "transparent",
                borderBottom: hasComments ? "1px solid #2a2a2a" : "none",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 8,
                    background: hasComments ? `${activeClub.color}20` : "#222",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 800, color: hasComments ? activeClub.color : "#555",
                  }}>{chapter.num}</div>
                  <span style={{ fontSize: 15, fontWeight: 600, color: hasComments ? "#eee" : "#666" }}>{chapter.title}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {hasComments && <span style={{ fontSize: 12, color: "#888" }}>{chapter.comments.length} comment{chapter.comments.length !== 1 ? "s" : ""}</span>}
                  {!hasComments && !isFuture && <span style={{ fontSize: 12, color: "#555", fontStyle: "italic" }}>No discussion yet</span>}
                </div>
              </div>

              {/* Comments */}
              {hasComments && (
                <div style={{ padding: "12px 20px" }}>
                  {chapter.comments.map((comment, cmi) => (
                    <div key={cmi} style={{
                      display: "flex", gap: 10, padding: "10px 0",
                      borderBottom: cmi < chapter.comments.length - 1 ? "1px solid #1a1a1a" : "none",
                    }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                        background: `${READERS.find(r => r.id === comment.user)?.color || '#555'}25`,
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
                      }}>{comment.avatar}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                          <span style={{ fontSize: 12, fontWeight: 700, color: "#ddd" }}>
                            {READERS.find(r => r.id === comment.user)?.name || comment.user}
                          </span>
                          <span style={{ fontSize: 10, color: "#555" }}>{comment.time}</span>
                        </div>
                        <p style={{ fontSize: 13, color: "#bbb", lineHeight: 1.6, margin: 0 }}>{comment.text}</p>
                      </div>
                    </div>
                  ))}

                  {/* Reply input */}
                  {isJoined && (
                    <div style={{ display: "flex", gap: 10, marginTop: 12, paddingTop: 12, borderTop: "1px solid #222" }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                        background: "linear-gradient(135deg, #E8A838, #D4912A)",
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
                      }}>{userProfile.avatar}</div>
                      <input
                        placeholder="Share your thoughts on this section..."
                        style={{
                          flex: 1, padding: "8px 14px", borderRadius: 10, border: "1px solid #333",
                          background: "#161616", color: "#eee", fontSize: 13, outline: "none",
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                        onFocus={e => e.target.style.borderColor = activeClub.color}
                        onBlur={e => e.target.style.borderColor = "#333"}
                        onKeyDown={e => { if (e.key === "Enter" && e.target.value) { showToast("Comment posted!"); e.target.value = ""; } }}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

