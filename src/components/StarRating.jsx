import { useState } from "react";

export default function StarRating({ rating, onRate, size = 18, interactive = false }) {
  const [hover, setHover] = useState(0);
  return <div style={{ display: "flex", alignItems: "center", gap: 1 }}>{[1,2,3,4,5].map(s => (
    <span key={s} onClick={interactive ? () => onRate(s) : undefined} onMouseEnter={interactive ? () => setHover(s) : undefined} onMouseLeave={interactive ? () => setHover(0) : undefined}
      style={{ cursor: interactive ? "pointer" : "default", fontSize: size, color: (hover || rating) >= s ? "#E8A838" : "#3a3a3a", transition: "color 0.15s" }}>★</span>
  ))}{rating > 0 && <span style={{ marginLeft: 6, fontSize: size * 0.75, color: "#999", fontWeight: 500 }}>{rating.toFixed(1)}</span>}</div>;
}

