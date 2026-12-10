// Talks (video reviews) is planned for later. Until then, a calm placeholder
// in the same style as the empty-shelves screen.
export default function TalksPage() {
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 4 }}>Talks</h1>
        <p style={{ fontSize: 15, color: "#777" }}>Video reviews from readers you trust.</p>
      </div>

      <div style={{ textAlign: "center", padding: "80px 20px", color: "#555" }}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%", margin: "0 auto 20px",
          background: "rgba(232,168,56,0.12)", display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontSize: 28, marginLeft: 4, color: "#E8A838" }}>▶</span>
        </div>
        <p style={{ fontSize: 20, fontWeight: 700, color: "#888", marginBottom: 8 }}>Coming soon</p>
        <p style={{ fontSize: 14, color: "#555", maxWidth: 420, margin: "0 auto", lineHeight: 1.6 }}>
          Quick takes and deep dives on the books you love, from the readers you follow.
          We're building the reading community first. Talks will follow.
        </p>
      </div>
    </div>
  );
}
