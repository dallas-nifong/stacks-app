import { useNavigate } from "react-router";
import { GoldLink } from "../../auth/ui";

// What signed-out visitors see: the original welcome screen, with
// sign-up and log-in in place of "Start Exploring".
export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div style={{
      position: "fixed", inset: 0, background: "linear-gradient(rgba(8,8,8,0.95), rgba(8,8,8,0.95)), #121212",
      // Inherited from the app behind it in the original; set here directly.
      color: "#e0e0e0", fontFamily: "'DM Sans', -apple-system, sans-serif",
      backdropFilter: "blur(20px)", zIndex: 3000,
      display: "flex", alignItems: "center", justifyContent: "center",
      animation: "fadeIn 0.5s ease",
    }}>
      <div style={{
        maxWidth: 560, width: "100%", textAlign: "center", padding: "40px 32px",
        animation: "scaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
      }}>
        {/* Logo */}
        <div style={{
          width: 72, height: 72, borderRadius: 18, margin: "0 auto 28px",
          background: "linear-gradient(135deg, #E8A838, #D4912A)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 36, fontWeight: 900, color: "#121212",
          boxShadow: "0 12px 40px rgba(232,168,56,0.3)",
        }}>S</div>

        <h1 style={{
          fontSize: 44, fontWeight: 800, color: "#f5f5f5",
          fontFamily: "'Playfair Display', Georgia, serif",
          margin: "0 0 8px", letterSpacing: -1,
        }}>Stacks</h1>

        <p style={{
          fontSize: 17, color: "#999", margin: "0 0 32px", lineHeight: 1.6,
          fontFamily: "'DM Sans', sans-serif",
        }}>Where your next favorite book finds you.</p>

        {/* Feature highlights */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12,
          marginBottom: 36, textAlign: "center",
        }}>
          {[
            { icon: "✦", label: "Mood-Based Discovery" },
            { icon: "▶", label: "Video Reviews (Soon)" },
            { icon: "♟", label: "Taste-Match System" },
            { icon: "◎", label: "Spoiler-Safe Book Clubs" },
            { icon: "📚", label: "Smart Shelving & DNF" },
            { icon: "📊", label: "Reading Analytics" },
          ].map((f, i) => (
            <div key={i} style={{
              padding: "14px 8px", borderRadius: 12,
              background: "rgba(255,255,255,0.03)", border: "1px solid #222",
            }}>
              <span style={{ fontSize: 20, display: "block", marginBottom: 6 }}>{f.icon}</span>
              <span style={{ fontSize: 11, color: "#888", fontWeight: 600 }}>{f.label}</span>
            </div>
          ))}
        </div>

        {/* Context line */}
        <div style={{
          padding: "14px 20px", borderRadius: 12, marginBottom: 28,
          background: "rgba(232,168,56,0.06)", border: "1px solid rgba(232,168,56,0.12)",
        }}>
          <p style={{ fontSize: 13, color: "#aaa", margin: 0, lineHeight: 1.6 }}>
            <span style={{ color: "#E8A838", fontWeight: 700 }}>Product Concept by Dallas Nifong</span>
            <span style={{ color: "#555" }}> · </span>
            Market research, competitive analysis, and interactive prototype for a social reading platform positioned as a Goodreads alternative.
          </p>
        </div>

        <button
          onClick={() => navigate("/signup")}
          style={{
            padding: "14px 40px", borderRadius: 14, border: "none",
            background: "linear-gradient(135deg, #E8A838, #D4912A)",
            color: "#121212", cursor: "pointer", fontSize: 16, fontWeight: 800,
            boxShadow: "0 8px 30px rgba(232,168,56,0.3)",
            transition: "all 0.3s", letterSpacing: 0.3,
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(232,168,56,0.4)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(232,168,56,0.3)"; }}
        >
          Create your account
        </button>

        <p style={{ fontSize: 13, color: "#777", marginTop: 16 }}>Already have an account? <GoldLink to="/login">Log in</GoldLink></p>
      </div>
    </div>
  );
}

