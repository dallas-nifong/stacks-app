// Building blocks for the account screens (sign up, log in, reset).
// Styles are borrowed from the welcome screen and the profile form so
// these screens look like the rest of Stacks.
import { useState } from "react";
import { Link } from "react-router";

const labelStyle = { fontSize: 11, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 6 };
const inputStyle = { width: "100%", padding: "10px 14px", borderRadius: 10, background: "#1a1a1a", color: "#eee", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif" };
const goldButton = {
  padding: "14px 40px", borderRadius: 14, border: "none",
  background: "linear-gradient(135deg, #E8A838, #D4912A)",
  color: "#121212", cursor: "pointer", fontSize: 16, fontWeight: 800,
  boxShadow: "0 8px 30px rgba(232,168,56,0.3)",
  transition: "all 0.3s", letterSpacing: 0.3, width: "100%",
};

// Full-screen dark backdrop, logo, heading, then the form.
export function AuthShell({ title, subtitle, children, wide = false }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "#121212", overflowY: "auto",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans', -apple-system, sans-serif", color: "#e0e0e0",
    }}>
      <div style={{ position: "fixed", inset: 0, background: "rgba(8,8,8,0.95)" }} />
      <div style={{
        position: "relative", maxWidth: wide ? 560 : 420, width: "100%", textAlign: "center", padding: "40px 32px",
        animation: "scaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
      }}>
        <Link to="/" aria-label="Stacks home" style={{ textDecoration: "none" }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14, margin: "0 auto 22px",
            background: "linear-gradient(135deg, #E8A838, #D4912A)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 28, fontWeight: 900, color: "#121212",
            boxShadow: "0 12px 40px rgba(232,168,56,0.3)",
          }}>S</div>
        </Link>
        <h1 style={{ fontSize: 32, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", margin: "0 0 8px", letterSpacing: -0.5 }}>{title}</h1>
        {subtitle && <p style={{ fontSize: 15, color: "#999", margin: "0 0 28px", lineHeight: 1.6 }}>{subtitle}</p>}
        <div style={{ textAlign: "left" }}>{children}</div>
      </div>
    </div>
  );
}

export function Field({ label, hint, hintTone = "muted", prefix, type = "text", ...inputProps }) {
  const [focused, setFocused] = useState(false);
  const [reveal, setReveal] = useState(false);
  const isPassword = type === "password";
  // Borders are set side by side (not with the "border" shorthand) so React
  // never re-adds a divider between joined pieces when focus changes.
  const edge = (top, right, bottom, left) => ({
    borderStyle: "solid", borderColor: focused ? "#E8A838" : "#333",
    borderWidth: [top, right, bottom, left].map(w => `${w}px`).join(" "),
  });
  const hintColor = { muted: "#777", ok: "#27AE60", error: "#e74c3c" }[hintTone];
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={labelStyle}>
        {label}
        <div style={{ display: "flex", alignItems: "stretch", marginTop: 6, textTransform: "none", letterSpacing: 0, fontWeight: 400 }}>
          {prefix && (
            <span style={{ padding: "10px 0 10px 14px", background: "#1a1a1a", ...edge(1, 0, 1, 1), borderRadius: "10px 0 0 10px", color: "#666", fontSize: 14 }}>{prefix}</span>
          )}
          <input
            {...inputProps}
            type={isPassword && reveal ? "text" : type}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={{
              ...inputStyle,
              ...edge(1, isPassword ? 0 : 1, 1, prefix ? 0 : 1),
              borderRadius: `${prefix ? 0 : 10}px ${isPassword ? 0 : 10}px ${isPassword ? 0 : 10}px ${prefix ? 0 : 10}px`,
              ...(prefix ? { paddingLeft: 2 } : {}),
            }}
          />
          {isPassword && (
            <button type="button" onClick={() => setReveal(r => !r)}
              style={{ padding: "0 14px", background: "#1a1a1a", ...edge(1, 1, 1, 0), borderRadius: "0 10px 10px 0", color: "#888", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              {reveal ? "Hide" : "Show"}
            </button>
          )}
        </div>
      </label>
      {hint && <p style={{ fontSize: 12, color: hintColor, margin: "6px 0 0", lineHeight: 1.4 }}>{hint}</p>}
    </div>
  );
}

export function PrimaryButton({ children, disabled, ...props }) {
  return (
    <button {...props} disabled={disabled}
      style={{ ...goldButton, marginTop: 8, opacity: disabled ? 0.5 : 1, cursor: disabled ? "default" : "pointer" }}
      onMouseEnter={e => { if (!disabled) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(232,168,56,0.4)"; } }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(232,168,56,0.3)"; }}
    >{children}</button>
  );
}

export function Notice({ tone = "info", children }) {
  const tones = {
    info: { background: "rgba(232,168,56,0.06)", border: "1px solid rgba(232,168,56,0.12)", color: "#bbb" },
    error: { background: "rgba(231,76,60,0.08)", border: "1px solid #e74c3c33", color: "#e88a80" },
  };
  return (
    <div role={tone === "error" ? "alert" : "status"} style={{ padding: "12px 16px", borderRadius: 12, marginBottom: 16, fontSize: 13, lineHeight: 1.6, ...tones[tone] }}>
      {children}
    </div>
  );
}

export function FooterLinks({ children }) {
  return <p style={{ fontSize: 13, color: "#777", textAlign: "center", marginTop: 20, lineHeight: 1.8 }}>{children}</p>;
}

export function GoldLink({ to, children }) {
  return <Link to={to} style={{ color: "#E8A838", fontWeight: 600, textDecoration: "none" }}>{children}</Link>;
}
