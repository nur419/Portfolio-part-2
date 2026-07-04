"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = ["About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position:     "fixed",
        top:          0,
        left:         0,
        right:        0,
        zIndex:       1000,
        padding:      "20px 5%",
        display:      "flex",
        alignItems:   "center",
        justifyContent: "space-between",
        transition:   "all 0.4s ease",
        background:   scrolled ? "rgba(3,3,10,0.9)"      : "transparent",
        backdropFilter: scrolled ? "blur(20px)"           : "none",
        borderBottom: scrolled ? "1px solid rgba(0,212,255,0.1)" : "none",
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <span
          style={{
            fontFamily:   "var(--font-bebas)",
            fontSize:     "28px",
            letterSpacing: "4px",
            color:        "#00d4ff",
          }}
        >
          PORT<span style={{ color: "#a855f7" }}>FOLIO</span>
        </span>
      </Link>

      {/* Links */}
      <div style={{ display: "flex", gap: "40px", alignItems: "center" }}>
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="nav-link"
            style={{
              fontSize:      "13px",
              fontWeight:    "500",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color:         "#94a3b8",
              textDecoration: "none",
              fontFamily:    "var(--font-outfit)",
            }}
          >
            {l}
          </a>
        ))}

        <a href="#contact" style={{ textDecoration: "none" }}>
          <button
            className="cta-btn"
            style={{
              padding:       "10px 24px",
              background:    "transparent",
              border:        "1px solid rgba(0,212,255,0.5)",
              borderRadius:  "4px",
              color:         "#00d4ff",
              fontSize:      "12px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontFamily:    "var(--font-outfit)",
              fontWeight:    "600",
            }}
          >
            Hire Me
          </button>
        </a>
      </div>
    </nav>
  );
}
