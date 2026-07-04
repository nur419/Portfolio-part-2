export default function About() {
  return (
    <section id="about" style={{ padding: "120px 8%" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>

        {/* Left: text */}
        <div>
          <div className="reveal" style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
            <div style={{ width: "40px", height: "1px", background: "#00d4ff" }} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "4px", color: "#00d4ff", textTransform: "uppercase" }}>About Me</span>
          </div>

          <h2 className="reveal" style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(48px, 6vw, 80px)", lineHeight: "0.9", letterSpacing: "3px", marginBottom: "32px" }}>
            <span style={{ display: "block", color: "#e2e8f0" }}>CRAFTING</span>
            <span className="gradient-text" style={{ display: "block" }}>DIGITAL</span>
            <span style={{ display: "block", color: "#e2e8f0" }}>EXCELLENCE</span>
          </h2>

          <p className="reveal" style={{ fontFamily: "var(--font-outfit)", fontSize: "16px", lineHeight: "1.8", color: "#94a3b8", marginBottom: "24px" }}>
            I&apos;m a passionate full-stack developer who transforms ideas into extraordinary digital
            experiences. I specialize in building scalable, high-performance web applications with
            cutting-edge technologies.
          </p>

          <p className="reveal" style={{ fontFamily: "var(--font-outfit)", fontSize: "16px", lineHeight: "1.8", color: "#94a3b8", marginBottom: "40px" }}>
            From sleek frontends built with{" "}
            <span style={{ color: "#00d4ff" }}>Next.js &amp; React</span> to robust backends powered by{" "}
            <span style={{ color: "#a855f7" }}>Express &amp; MongoDB</span>, I deliver end-to-end solutions
            that scale.
          </p>

          <div className="reveal" style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            {["React", "Node.js", "System Design"].map((tag) => (
              <span
                key={tag}
                className="glass"
                style={{ padding: "8px 20px", borderRadius: "2px", fontSize: "12px", letterSpacing: "2px", color: "#00d4ff", border: "1px solid rgba(0,212,255,0.2)", fontFamily: "var(--font-mono)" }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right: card */}
        <div className="reveal" style={{ position: "relative" }}>
          <div className="glow-border">
            <div
              className="glass"
              style={{ borderRadius: "8px", padding: "48px", textAlign: "center", background: "rgba(0,0,0,0.6)" }}
            >
              {/* Avatar */}
              <div
                className="animate-float"
                style={{ width: "120px", height: "120px", borderRadius: "50%", background: "linear-gradient(135deg, #00d4ff, #a855f7)", margin: "0 auto 24px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "48px" }}
              >
                👨‍💻
              </div>

              <h3 style={{ fontFamily: "var(--font-bebas)", fontSize: "32px", letterSpacing: "3px", color: "#e2e8f0", marginBottom: "8px" }}>
                Your Name
              </h3>
              <p style={{ color: "#00d4ff", fontSize: "13px", letterSpacing: "3px", marginBottom: "32px", fontFamily: "var(--font-mono)" }}>
                FULL STACK DEVELOPER
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                {[
                  { label: "Frontend", value: "Next.js"   },
                  { label: "Backend",  value: "Node.js"   },
                  { label: "Database", value: "MongoDB"   },
                  { label: "Cloud",    value: "Supabase"  },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "4px", padding: "12px" }}
                  >
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "2px", color: "#64748b", textTransform: "uppercase", marginBottom: "4px" }}>{item.label}</div>
                    <div style={{ fontFamily: "var(--font-outfit)", fontSize: "14px", fontWeight: "600", color: "#e2e8f0" }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div className="glass animate-float" style={{ position: "absolute", top: "-20px", right: "-20px", padding: "12px 20px", borderRadius: "4px", border: "1px solid rgba(0,212,255,0.3)" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "#00d4ff", letterSpacing: "1px" }}>⚡ Open to Work</span>
          </div>
          <div className="glass animate-float-delay" style={{ position: "absolute", bottom: "-20px", left: "-20px", padding: "12px 20px", borderRadius: "4px", border: "1px solid rgba(168,85,247,0.3)" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "#a855f7", letterSpacing: "1px" }}>🚀 50+ Projects</span>
          </div>
        </div>
      </div>
    </section>
  );
}
