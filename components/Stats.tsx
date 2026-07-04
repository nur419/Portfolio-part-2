"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { num: 50, suffix: "+", label: "Projects Completed" },
  { num: 3,  suffix: "+", label: "Years Experience"   },
  { num: 30, suffix: "+", label: "Happy Clients"       },
  { num: 8,  suffix: "",  label: "Tech Mastered"       },
];

function Counter({ end, suffix, duration = 2000 }: { end: number; suffix: string; duration?: number }) {
  const [count,   setCount]   = useState(0);
  const ref     = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const startTime = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased    = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * end));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Stats() {
  return (
    <section style={{ padding: "80px 8%", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "40px", textAlign: "center" }}>
        {stats.map((s, i) => (
          <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
            <div
              className="gradient-text"
              style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(48px, 5vw, 72px)", lineHeight: 1 }}
            >
              <Counter end={s.num} suffix={s.suffix} />
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "2px", color: "#64748b", textTransform: "uppercase", marginTop: "8px" }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
