"use client";

const projects = [
  {
    title: "E-Commerce Platform",
    desc:  "Full-stack marketplace with real-time inventory, payment processing, and AI recommendations.",
    tech:  ["Next.js", "MongoDB", "Supabase"],
    color: "#00d4ff",
    num:   "01",
    link:  "#",
  },
  {
    title: "SaaS Dashboard",
    desc:  "Analytics dashboard with live data visualization, team collaboration & role-based access.",
    tech:  ["React", "TypeScript", "Express.js"],
    color: "#a855f7",
    num:   "02",
    link:  "#",
  },
  {
    title: "Social Media App",
    desc:  "Real-time social platform with posts, stories, messaging, and algorithmic feed.",
    tech:  ["Next.js", "Supabase", "Tailwind"],
    color: "#f59e0b",
    num:   "03",
    link:  "#",
  },
  {
    title: "Dev Portfolio CMS",
    desc:  "Headless CMS with drag-and-drop builder, markdown support, and one-click deploy.",
    tech:  ["TypeScript", "MongoDB", "Express.js"],
    color: "#10b981",
    num:   "04",
    link:  "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "120px 8%" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "80px" }}>
        <div>
          <div className="reveal" style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
            <div style={{ width: "40px", height: "1px", background: "#00d4ff" }} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "4px", color: "#00d4ff", textTransform: "uppercase" }}>Featured Work</span>
          </div>
          <h2 className="reveal" style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(48px, 7vw, 90px)", letterSpacing: "4px", lineHeight: "0.9" }}>
            <span style={{ color: "#e2e8f0" }}>SELECTED</span>
            <br />
            <span className="gradient-text">PROJECTS</span>
          </h2>
        </div>
        <p className="reveal" style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#64748b" }}>
          Scroll to explore →
        </p>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        {projects.map((p, i) => (
          <a
            key={p.title}
            href={p.link}
            style={{ textDecoration: "none" }}
          >
            <div
              className="project-card reveal glass"
              style={{
                borderRadius: "12px",
                border:       "1px solid rgba(255,255,255,0.06)",
                padding:      "48px",
                position:     "relative",
                overflow:     "hidden",
                transitionDelay: `${i * 0.1}s`,
                cursor:       "pointer",
              }}
              onMouseEnter={(e) => {
                const card = e.currentTarget as HTMLDivElement;
                card.style.borderColor = `${p.color}50`;
                const num = card.querySelector<HTMLDivElement>(".proj-num");
                if (num) num.style.color = p.color;
              }}
              onMouseLeave={(e) => {
                const card = e.currentTarget as HTMLDivElement;
                card.style.borderColor = "rgba(255,255,255,0.06)";
                const num = card.querySelector<HTMLDivElement>(".proj-num");
                if (num) num.style.color = "#1e293b";
              }}
            >
              {/* Radial glow */}
              <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 100% 0%, ${p.color}08, transparent 60%)`, pointerEvents: "none" }} />

              {/* Number */}
              <div
                className="proj-num"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "80px", lineHeight: 1, color: "#1e293b", letterSpacing: "4px", marginBottom: "16px", transition: "color 0.3s ease" }}
              >
                {p.num}
              </div>

              <h3 style={{ fontFamily: "var(--font-outfit)", fontSize: "22px", fontWeight: "700", color: "#e2e8f0", marginBottom: "12px", letterSpacing: "1px" }}>
                {p.title}
              </h3>
              <p style={{ fontFamily: "var(--font-outfit)", fontSize: "15px", lineHeight: "1.7", color: "#94a3b8", marginBottom: "32px" }}>
                {p.desc}
              </p>

              {/* Tech tags */}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {p.tech.map((t) => (
                  <span
                    key={t}
                    style={{ padding: "6px 16px", borderRadius: "2px", fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "2px", color: p.color, background: `${p.color}15`, border: `1px solid ${p.color}30`, textTransform: "uppercase" }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Arrow icon */}
              <div style={{ position: "absolute", bottom: "48px", right: "48px", width: "48px", height: "48px", borderRadius: "50%", border: `1px solid ${p.color}40`, display: "flex", alignItems: "center", justifyContent: "center", color: p.color, fontSize: "18px" }}>
                →
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
