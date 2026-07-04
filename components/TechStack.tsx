
const techStack = [
  { name: "Next.js",     icon: "▲",  color: "#ffffff", desc: "React Framework" },
  { name: "TypeScript",  icon: "TS", color: "#3178c6", desc: "Type Safety"     },
  { name: "React",       icon: "⚛",  color: "#61dafb", desc: "UI Library"      },
  { name: "Tailwind",    icon: "🌊", color: "#38bdf8", desc: "CSS Framework"   },
  { name: "MongoDB",     icon: "🍃", color: "#47a248", desc: "NoSQL Database"  },
  { name: "Express.js",  icon: "⚡", color: "#f0db4f", desc: "Node Framework"  },
  { name: "Supabase",    icon: "🔋", color: "#3ecf8e", desc: "BaaS Platform"   },
  { name: "JavaScript",  icon: "JS", color: "#f7df1e", desc: "Core Language"   },
];

export default function TechStack() {
  return (
    <section id="skills" style={{ padding: "120px 8%", background: "#07070f" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "80px" }}>
        <div className="reveal" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginBottom: "24px" }}>
          <div style={{ width: "40px", height: "1px", background: "#00d4ff" }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "4px", color: "#00d4ff", textTransform: "uppercase" }}>Tech Stack</span>
          <div style={{ width: "40px", height: "1px", background: "#00d4ff" }} />
        </div>
        <h2 className="reveal" style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(48px, 7vw, 90px)", letterSpacing: "4px", lineHeight: "0.9" }}>
          <span className="gradient-text">TOOLS</span>
          <span style={{ color: "#e2e8f0" }}> &amp; TECH</span>
        </h2>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
        {techStack.map((tech, i) => (
          <div
            key={tech.name}
            className="tech-card reveal glass"
            style={{ padding: "32px 24px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.06)", textAlign: "center", position: "relative", overflow: "hidden", transitionDelay: `${i * 0.07}s`, cursor: "pointer" }}
          >
            {/* Glow bg */}
            <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 0%, ${tech.color}08, transparent 70%)`, pointerEvents: "none" }} />

            {/* Icon */}
            <div style={{ width: "64px", height: "64px", borderRadius: "12px", background: `${tech.color}15`, border: `1px solid ${tech.color}30`, margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", color: tech.color, fontWeight: "700", fontSize: "20px" }}>
              {tech.icon}
            </div>

            <h3 style={{ fontFamily: "var(--font-outfit)", fontSize: "16px", fontWeight: "700", color: "#e2e8f0", marginBottom: "6px", letterSpacing: "1px" }}>{tech.name}</h3>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "#64748b", letterSpacing: "2px", textTransform: "uppercase" }}>{tech.desc}</p>

            {/* Bottom accent line */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, transparent, ${tech.color}, transparent)`, opacity: 0.5 }} />
          </div>
        ))}
      </div>
    </section>
  );
}
