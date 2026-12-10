// A plain full-screen message in the Stacks style. With no title it's a
// quiet dark screen, shown for the moment it takes to check who's signed in.
export default function StatusScreen({ title, message, children }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "#121212", color: "#e0e0e0",
      display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center",
      fontFamily: "'DM Sans', -apple-system, sans-serif", padding: 32,
    }}>
      {title && (
        <div style={{ maxWidth: 440 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", margin: "0 0 10px" }}>{title}</h1>
          {message && <p style={{ fontSize: 15, color: "#999", lineHeight: 1.6, margin: 0 }}>{message}</p>}
          {children}
        </div>
      )}
    </div>
  );
}
