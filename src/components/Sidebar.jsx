import { useLocation, useNavigate } from "react-router";
import { useAppState } from "../state/appStateContext";
import { BOOKS } from "../data/books";
import NavItem from "./NavItem";

export default function Sidebar() {
  const { userBooks, readingProgress, setSelectedBook, userProfile } = useAppState();
  const navigate = useNavigate();
  const view = useLocation().pathname.split("/")[1];
  return (
    <aside style={{ width: 240, background: "linear-gradient(180deg, #161616, #1a1a1a)", borderRight: "1px solid #222", padding: "24px 16px", display: "flex", flexDirection: "column", flexShrink: 0, position: "sticky", top: 0, height: "100vh" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36, padding: "0 8px" }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, background: "linear-gradient(135deg, #E8A838, #D4912A)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, color: "#121212" }}>S</div>
        <span style={{ fontSize: 22, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", letterSpacing: -0.5 }}>Stacks</span>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
        <NavItem id="discover" label="Discover" icon="✦" />
        <NavItem id="talks" label="Talks" icon="▶" badge="Soon" />
        <NavItem id="clubs" label="Book Clubs" icon="◎" />
        <NavItem id="voices" label="Trusted Voices" icon="♟" />
        <NavItem id="shelves" label="My Shelves" icon="📚" />
        <NavItem id="stats" label="Reading Stats" icon="📊" />
      </nav>

      {(userBooks.reading?.length > 0) && (
        <div style={{ padding: 16, background: "rgba(232,168,56,0.06)", borderRadius: 12, border: "1px solid rgba(232,168,56,0.1)", marginBottom: 12 }}>
          <p style={{ fontSize: 11, color: "#E8A838", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Currently Reading</p>
          {userBooks.reading.map(id => {
            const b = BOOKS.find(book => book.id === id);
            if (!b) return null;
            const prog = readingProgress[id] || 0;
            return (
              <div key={id} onClick={() => setSelectedBook(b)} style={{ display: "flex", gap: 10, marginBottom: 8, cursor: "pointer", padding: "4px 0" }}>
                <img src={b.cover} alt={b.title} style={{ width: 32, height: 48, borderRadius: 4, objectFit: "cover" }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "#ddd", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", margin: 0 }}>{b.title}</p>
                  <div style={{ height: 3, background: "#2a2a2a", borderRadius: 2, marginTop: 6, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(prog / b.pages) * 100}%`, background: "linear-gradient(90deg, #E8A838, #F0C060)", borderRadius: 2, transition: "width 0.5s" }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* User Profile Button */}
      <div
        onClick={() => navigate("/profile")}
        style={{
          display: "flex", alignItems: "center", gap: 10, padding: "12px 12px",
          borderRadius: 12, cursor: "pointer", transition: "all 0.2s",
          background: view === "profile" ? "rgba(232,168,56,0.08)" : "transparent",
          border: view === "profile" ? "1px solid rgba(232,168,56,0.15)" : "1px solid transparent",
        }}
        onMouseEnter={e => { if (view !== "profile") e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
        onMouseLeave={e => { if (view !== "profile") e.currentTarget.style.background = "transparent"; }}
      >
        <div style={{
          width: 36, height: 36, borderRadius: "50%",
          background: "linear-gradient(135deg, #E8A838, #D4912A)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, flexShrink: 0,
        }}>{userProfile.avatar}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: "#eee", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{userProfile.name}</p>
          <p style={{ fontSize: 11, color: "#666", margin: 0 }}>@{userProfile.handle}</p>
        </div>
        <span style={{ fontSize: 14, color: "#555" }}>⚙</span>
      </div>
    </aside>
  );
}

