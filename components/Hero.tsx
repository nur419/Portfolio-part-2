import dynamic from "next/dynamic";

// HeroCanvas uses Three.js (browser-only), so we load it only on client side
const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

export default function Hero() {
  return (
    <section
      id="hero"
      className="grid-bg"
      style={{ height: "100vh", position: "relative", display: "flex", alignItems: "center", overflow: "hidden" }}
    >
      {/* 3D Three.js background */}
      <HeroCanvas />

      {/* Dark radial overlay */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, #03030a 100%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "200px", background: "linear-gradient(to top, #03030a, transparent)", pointerEvents: "none" }} />

      {/* Text content */}
      <div style={{ position: "relative", zIndex: 10, padding: "0 8%", maxWidth: "900px" }}>

        {/* Badge */}
        <div className="hero-line-1" style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
          <div style={{ width: "40px", height: "1px", background: "#00d4ff" }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "4px", color: "#00d4ff", textTransform: "uppercase" }}>
            Available for Work
          </span>
        </div>

        {/* Headline */}
        <h1 className="hero-line-2" style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(70px, 10vw, 130px)", lineHeight: "0.9", letterSpacing: "4px", marginBottom: "12px" }}>
          <span style={{ display: "block", color: "#e2e8f0" }}>FULL STACK</span>
          <span className="gradient-text" style={{ display: "block" }}>DEVELOPER</span>
        </h1>

        {/* Sub-text */}
        <p className="hero-line-3" style={{ fontSize: "18px", color: "#94a3b8", maxWidth: "500px", lineHeight: "1.7", marginBottom: "48px", fontFamily: "var(--font-outfit)" }}>
          Building immersive digital experiences with{" "}
          <span style={{ color: "#00d4ff" }}>Next.js</span>,{" "}
          <span style={{ color: "#a855f7" }}>TypeScript</span>, and modern web technologies.
        </p>

        {/* CTA buttons */}
        <div className="hero-line-4" style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <a href="#projects" style={{ textDecoration: "none" }}>
            <button
              className="cta-btn"
              style={{ padding: "16px 40px", background: "#00d4ff", border: "none", borderRadius: "4px", color: "#000", fontFamily: "var(--font-outfit)", fontWeight: "700", fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase" }}
            >
              View Work
            </button>
          </a>
          <a href="#contact" style={{ textDecoration: "none" }}>
            <button
              className="cta-btn glass"
              style={{ padding: "16px 40px", border: "1px solid rgba(0,212,255,0.3)", borderRadius: "4px", color: "#00d4ff", background: "transparent", fontFamily: "var(--font-outfit)", fontWeight: "600", fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase" }}
            >
              Get In Touch
            </button>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll" style={{ position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "3px", color: "#475569", textTransform: "uppercase" }}>Scroll</span>
        <div className="animate-pulse-glow" style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, #00d4ff, transparent)" }} />
      </div>
    </section>
  );
}
