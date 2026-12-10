import { useNavigate } from "react-router";
import { useAppState } from "../state/appStateContext";
import { BOOKS } from "../data/books";
import { READERS } from "../data/readers";
import { CLUBS } from "../data/clubs";

export default function ClubsPage() {
  const { joinedClubs, setJoinedClubs, showToast, animateIn } = useAppState();
  const navigate = useNavigate();
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>Book Clubs</h1>
        <p style={{ fontSize: 15, color: "#777" }}>Read together, discuss chapter by chapter, no spoilers.</p>
      </div>

      {/* Create Club CTA */}
      <div style={{
        padding: "20px 24px", borderRadius: 16, marginBottom: 28,
        background: "linear-gradient(135deg, rgba(232,168,56,0.08), rgba(232,168,56,0.03))",
        border: "1px dashed rgba(232,168,56,0.3)", display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <p style={{ fontSize: 15, fontWeight: 700, color: "#f0f0f0", marginBottom: 4 }}>Start a club</p>
          <p style={{ fontSize: 13, color: "#888" }}>Pick a book, invite readers or go public, and start discussing</p>
        </div>
        <button onClick={() => showToast("Club creation coming soon!")} style={{
          padding: "10px 24px", borderRadius: 10, border: "none",
          background: "linear-gradient(135deg, #E8A838, #D4912A)", color: "#121212",
          cursor: "pointer", fontSize: 13, fontWeight: 700,
        }}>+ New Club</button>
      </div>

      {/* Club filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <button style={{ padding: "8px 18px", borderRadius: 10, border: "1.5px solid #E8A838", background: "rgba(232,168,56,0.12)", color: "#E8A838", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>All Clubs</button>
        <button style={{ padding: "8px 18px", borderRadius: 10, border: "1px solid #2a2a2a", background: "rgba(255,255,255,0.03)", color: "#999", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>My Clubs</button>
        <button style={{ padding: "8px 18px", borderRadius: 10, border: "1px solid #2a2a2a", background: "rgba(255,255,255,0.03)", color: "#999", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Public</button>
        <button style={{ padding: "8px 18px", borderRadius: 10, border: "1px solid #2a2a2a", background: "rgba(255,255,255,0.03)", color: "#999", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Private</button>
      </div>

      {/* Club Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 20 }}>
        {CLUBS.map((club, i) => {
          const book = BOOKS.find(b => b.id === club.bookId);
          const host = READERS.find(r => r.id === club.host);
          const isJoined = joinedClubs.includes(club.id);
          const totalComments = club.chapters.reduce((s, ch) => s + ch.comments.length, 0);
          if (!book || !host) return null;
          return (
            <div key={club.id} style={{
              borderRadius: 16, background: "linear-gradient(145deg, #1e1e1e, #252525)",
              border: isJoined ? `1px solid ${club.color}44` : "1px solid #2a2a2a",
              overflow: "hidden", transition: "all 0.3s", cursor: "pointer",
              animation: animateIn ? `fadeSlideUp 0.5s ease ${i * 0.08}s both` : "none",
            }}
              onClick={() => navigate(`/clubs/${club.id}`)}
              onMouseEnter={e => { e.currentTarget.style.borderColor = club.color; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = isJoined ? `${club.color}44` : "#2a2a2a"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              {/* Club header with book cover */}
              <div style={{ display: "flex", gap: 16, padding: "18px 18px 0" }}>
                <img src={book.cover} alt={book.title} style={{ width: 64, height: 96, borderRadius: 8, objectFit: "cover", boxShadow: "0 4px 16px rgba(0,0,0,0.4)", flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: "#f0f0f0", margin: 0, fontFamily: "'Playfair Display', serif" }}>{club.name}</h3>
                    {!club.isPublic && <span style={{ fontSize: 9, padding: "2px 8px", borderRadius: 10, background: "rgba(255,255,255,0.06)", color: "#888", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>Private</span>}
                  </div>
                  <p style={{ fontSize: 12, color: "#999", margin: "0 0 6px" }}>
                    <span style={{ color: "#bbb", fontWeight: 600 }}>{book.title}</span> by {book.author}
                  </p>
                  <p style={{ fontSize: 12, color: "#777", lineHeight: 1.5, margin: 0 }}>{club.desc}</p>
                </div>
              </div>

              <div style={{ padding: "14px 18px 18px" }}>
                {/* Host & members */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: `${host.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}>{host.avatar}</div>
                    <span style={{ fontSize: 11, color: "#888" }}>Hosted by <span style={{ color: "#bbb", fontWeight: 600 }}>{host.name}</span></span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <div style={{ display: "flex" }}>
                      {club.members.slice(0, 4).map((mId, mi) => {
                        const m = READERS.find(r => r.id === mId);
                        if (!m) return null;
                        return (
                          <div key={mId} style={{
                            width: 20, height: 20, borderRadius: "50%", background: `${m.color}33`,
                            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10,
                            border: "1.5px solid #1e1e1e", marginLeft: mi > 0 ? -6 : 0, zIndex: 4 - mi,
                          }}>{m.avatar}</div>
                        );
                      })}
                    </div>
                    <span style={{ fontSize: 11, color: "#666" }}>{club.members.length + 1}</span>
                  </div>
                </div>

                {/* Progress & activity */}
                <div style={{ display: "flex", gap: 16, paddingTop: 12, borderTop: "1px solid #222" }}>
                  <div>
                    <p style={{ fontSize: 16, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', serif", margin: 0 }}>{club.chapters.filter(c => c.comments.length > 0).length}/{club.chapters.length}</p>
                    <p style={{ fontSize: 10, color: "#666", fontWeight: 600, textTransform: "uppercase", margin: 0 }}>Sections</p>
                  </div>
                  <div>
                    <p style={{ fontSize: 16, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', serif", margin: 0 }}>{totalComments}</p>
                    <p style={{ fontSize: 10, color: "#666", fontWeight: 600, textTransform: "uppercase", margin: 0 }}>Comments</p>
                  </div>
                  <div style={{ marginLeft: "auto" }}>
                    <button onClick={e => {
                      e.stopPropagation();
                      if (isJoined) {
                        setJoinedClubs(prev => prev.filter(id => id !== club.id));
                        showToast(`Left ${club.name}`);
                      } else {
                        setJoinedClubs(prev => [...prev, club.id]);
                        showToast(`Joined ${club.name}!`);
                      }
                    }} style={{
                      padding: "8px 20px", borderRadius: 10, border: "none",
                      background: isJoined ? `${club.color}20` : "linear-gradient(135deg, #E8A838, #D4912A)",
                      color: isJoined ? club.color : "#121212",
                      cursor: "pointer", fontSize: 12, fontWeight: 700,
                    }}>
                      {isJoined ? "✓ Joined" : "Join Club"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

