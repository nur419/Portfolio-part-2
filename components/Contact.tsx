'use client';
const socials = ["GitHub", "Twitter", "Dribbble", "LinkedIn"];

export default function Contact() {
  return (
    <section id="contact" style={{ padding: "120px 8%", background: "#07070f", textAlign: "center" }}>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>

        {/* Label */}
        <div className="reveal" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginBottom: "24px" }}>
          <div style={{ width: "40px", height: "1px", background: "#00d4ff" }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "4px", color: "#00d4ff", textTransform: "uppercase" }}>Get In Touch</span>
          <div style={{ width: "40px", height: "1px", background: "#00d4ff" }} />
        </div>

        {/* Heading */}
        <h2 className="reveal" style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(56px, 8vw, 100px)", lineHeight: "0.9", letterSpacing: "4px", marginBottom: "24px" }}>
          <span style={{ color: "#e2e8f0" }}>LET&apos;S</span>
          <br />
          <span className="gradient-text">WORK TOGETHER</span>
        </h2>

        <p className="reveal" style={{ fontFamily: "var(--font-outfit)", fontSize: "17px", color: "#94a3b8", lineHeight: "1.8", marginBottom: "56px" }}>
          Have a project in mind? I&apos;d love to hear about it. Let&apos;s build something extraordinary together.
        </p>

        {/* Buttons */}
        <div className="reveal" style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="mailto:hello@yourportfolio.com" style={{ textDecoration: "none" }}>
            <button
              className="cta-btn"
              style={{ padding: "18px 48px", background: "#00d4ff", border: "none", borderRadius: "4px", color: "#000", fontFamily: "var(--font-outfit)", fontWeight: "700", fontSize: "14px", letterSpacing: "2px", textTransform: "uppercase" }}
            >
              ✉ Send Email
            </button>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
            <button
              className="cta-btn glass"
              style={{ padding: "18px 48px", border: "1px solid rgba(168,85,247,0.4)", borderRadius: "4px", color: "#a855f7", background: "transparent", fontFamily: "var(--font-outfit)", fontWeight: "600", fontSize: "14px", letterSpacing: "2px", textTransform: "uppercase" }}
            >
              LinkedIn
            </button>
          </a>
        </div>

        {/* Social Links */}
        <div className="reveal" style={{ display: "flex", gap: "32px", justifyContent: "center", marginTop: "64px" }}>
          {socials.map((s) => (
            <a
              key={s}
              href="#"
              style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "2px", color: "#64748b", textDecoration: "none", textTransform: "uppercase", transition: "color 0.3s" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#00d4ff")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#64748b")}
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
