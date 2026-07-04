export default function Footer() {
  return (
    <footer
      style={{
        padding:        "40px 8%",
        borderTop:      "1px solid rgba(255,255,255,0.06)",
        display:        "flex",
        justifyContent: "space-between",
        alignItems:     "center",
        flexWrap:       "wrap",
        gap:            "16px",
      }}
    >
      <div style={{ fontFamily: "var(--font-bebas)", fontSize: "20px", letterSpacing: "4px", color: "#1e293b" }}>
        PORT<span style={{ color: "#2d3748" }}>FOLIO</span>
      </div>

      <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "#334155", letterSpacing: "2px" }}>
        © {new Date().getFullYear()} — DESIGNED &amp; BUILT WITH ❤️
      </p>

      <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "#334155", letterSpacing: "2px" }}>
        NEXT.JS · REACT · TS
      </div>
    </footer>
  );
}
