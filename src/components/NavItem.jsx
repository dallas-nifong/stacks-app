import { useLocation, useNavigate } from "react-router";

export default function NavItem({ id, label, icon, badge }) {
  const navigate = useNavigate();
  const view = useLocation().pathname.split("/")[1];
  return (
    <button onClick={() => navigate(`/${id}`)}
      style={{
        display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", borderRadius: 10,
        border: "none", background: view === id ? "rgba(232,168,56,0.12)" : "transparent",
        color: view === id ? "#E8A838" : "#888", cursor: "pointer", fontSize: 14, fontWeight: view === id ? 700 : 500,
        width: "100%", textAlign: "left", transition: "all 0.2s",
      }}
      onMouseEnter={e => { if (view !== id) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
      onMouseLeave={e => { if (view !== id) e.currentTarget.style.background = "transparent"; }}
    >
      <span style={{ fontSize: 18 }}>{icon}</span> {label}
      {badge && <span style={{ marginLeft: "auto", fontSize: 9, padding: "2px 8px", borderRadius: 10, background: "rgba(255,255,255,0.06)", color: "#888", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{badge}</span>}
    </button>
  );
}

