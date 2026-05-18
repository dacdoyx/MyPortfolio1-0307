import { useEffect, useRef, useState } from "react";

const PROJECTS = [
  {
    id: 1,
    title: "SKULL_REBORN",
    category: "3D Modeling",
    year: "2024",
    desc: "Hyper-detailed mechanical skull study. Chrome plating meets neon circuitry in a dark atmospheric render.",
    img: "/project1.png",
    tags: ["Blender", "Cycles", "Substance"]
  },
  {
    id: 2,
    title: "SHARD_THEORY",
    category: "Abstract 3D",
    year: "2024",
    desc: "Geometric fragmentation study — glass and void. A chaotic exploration of tension through form.",
    img: "/project2.png",
    tags: ["Cinema4D", "Redshift", "AfterEffects"]
  },
  {
    id: 3,
    title: "DYSTOPIA_01",
    category: "Environment Design",
    year: "2023",
    desc: "Cyberpunk cityscape at 3AM. Neon reflections on rain-soaked concrete. Unreal Engine visualization.",
    img: "/project3.png",
    tags: ["Unreal 5", "Megascans", "Lumen"]
  },
  {
    id: 4,
    title: "FRAGMENT_SELF",
    category: "Character VFX",
    year: "2024",
    desc: "Digital identity dissolution. A figure breaking apart into pixel chaos — exploring identity in virtual space.",
    img: "/project4.png",
    tags: ["Houdini", "Karma", "VEX"]
  },
  {
    id: 5,
    title: "IGNITION_CORE",
    category: "Texture Study",
    year: "2023",
    desc: "Obsidian surface with molten fissures. Deep material study on destruction and raw geological power.",
    img: "/project5.png",
    tags: ["ZBrush", "Substance", "Marmoset"]
  },
  {
    id: 6,
    title: "MECH_WRAITH",
    category: "Character Design",
    year: "2024",
    desc: "Battle-scarred mech warrior. Inspired by brutalist architecture and industrial warfare aesthetics.",
    img: "/project6.png",
    tags: ["Blender", "Cycles", "Photoshop"]
  },
];

const SERVICES = [
  { id: "01", title: "3D MODELING", desc: "High-fidelity models for games, film, and digital art. Characters, environments, props — all with obsessive detail." },
  { id: "02", title: "VFX & SIMULATION", desc: "Destruction, particles, fluid dynamics, and procedural chaos. Making things look like they shouldn't exist." },
  { id: "03", title: "ENVIRONMENT DESIGN", desc: "Worldbuilding through 3D. Dark atmospheres, dystopian cities, otherworldly landscapes." },
  { id: "04", title: "MOTION GRAPHICS", desc: "Animated titles, transitions, and visual identity in motion. Raw and kinetic." },
  { id: "05", title: "ART DIRECTION", desc: "Visual strategy for brands that want to look dangerous. Not safe. Definitely not corporate." },
  { id: "06", title: "REAL-TIME 3D", desc: "Unreal Engine and web-based 3D experiences. Interactive, immersive, and technically chaotic." },
];

const SKILLS = [
  { name: "Blender", level: 95 },
  { name: "Cinema 4D", level: 88 },
  { name: "Unreal Engine", level: 82 },
  { name: "Houdini", level: 75 },
  { name: "ZBrush", level: 90 },
  { name: "Substance Painter", level: 92 },
  { name: "After Effects", level: 85 },
  { name: "Photoshop", level: 93 },
];

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    const els = document.querySelectorAll(".reveal, .reveal-left");
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["ABOUT", "WORK", "SERVICES", "SKILLS", "CONTACT"];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        padding: "1.2rem 2.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "background 0.3s, backdrop-filter 0.3s",
        background: scrolled ? "rgba(10,10,10,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(230,57,70,0.15)" : "none",
      }}
    >
      <a href="#hero" style={{ textDecoration: "none" }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.4rem", letterSpacing: "0.15em", color: "#fff" }}>
          DKM<span style={{ color: "var(--red)" }}>.</span>
        </div>
      </a>

      {/* Desktop links */}
      <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }} className="hidden-mobile">
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              color: "var(--muted)",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--red)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
          >
            {l}
          </a>
        ))}
        <a
          href="#contact"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "0.85rem",
            letterSpacing: "0.15em",
            color: "var(--bg)",
            background: "var(--red)",
            padding: "0.5rem 1.2rem",
            textDecoration: "none",
            transition: "box-shadow 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 20px var(--red-glow)")}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = "none")}
        >
          HIRE ME
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: "none", border: "none", cursor: "pointer", display: "none", flexDirection: "column", gap: "5px" }}
        className="mobile-menu-btn"
        aria-label="Menu"
      >
        {[0, 1, 2].map(i => (
          <span key={i} style={{ display: "block", width: "24px", height: "2px", background: i === 1 ? "var(--red)" : "var(--white)" }} />
        ))}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(10,10,10,0.98)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "2.5rem",
          zIndex: 2000,
        }}>
          <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: "1.5rem", right: "2rem", background: "none", border: "none", color: "var(--red)", fontSize: "1.5rem", cursor: "pointer" }}>✕</button>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2.5rem", letterSpacing: "0.2em", color: "var(--white)", textDecoration: "none" }}
            >{l}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}

function Hero() {
  const [typed, setTyped] = useState("");
  const fullText = "3D CHAOTIC DEVELOPER";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) clearInterval(interval);
    }, 70);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "0 5vw",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background red glow */}
      <div style={{
        position: "absolute",
        top: "30%", right: "10%",
        width: "500px", height: "500px",
        background: "radial-gradient(circle, rgba(230,57,70,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: "10%", left: "5%",
        width: "300px", height: "300px",
        background: "radial-gradient(circle, rgba(230,57,70,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Scanline */}
      <div className="scanline" />

      {/* Grid lines */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "linear-gradient(rgba(230,57,70,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(230,57,70,0.04) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="section-label" style={{ marginBottom: "1.5rem", animation: "fadeInLeft 0.8s ease forwards" }}>
          &gt; PORTFOLIO_v2.24 — LOADED
        </div>

        {/* Main name with glitch */}
        <h1
          className="glitch-text"
          data-text="DODI"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(5rem, 18vw, 18rem)",
            lineHeight: 0.85,
            letterSpacing: "0.02em",
            color: "var(--white)",
            animation: "fadeInUp 1s ease forwards",
          }}
        >
          DODI
        </h1>
        <h1
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(5rem, 18vw, 18rem)",
            lineHeight: 0.85,
            letterSpacing: "0.02em",
            color: "transparent",
            WebkitTextStroke: "1px var(--red)",
            animation: "fadeInUp 1s ease 0.15s both",
          }}
        >
          KENCANA
        </h1>
        <h1
          className="glitch-text"
          data-text="MANIK"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(5rem, 18vw, 18rem)",
            lineHeight: 0.85,
            letterSpacing: "0.02em",
            color: "var(--white)",
            animation: "fadeInUp 1s ease 0.3s both",
          }}
        >
          MANIK
        </h1>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "2rem", flexWrap: "wrap" }}>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "clamp(0.8rem, 2vw, 1rem)",
            color: "var(--red)",
            letterSpacing: "0.3em",
            animation: "fadeInUp 1s ease 0.5s both",
          }}>
            {typed}
            <span className="cursor-blink" style={{ color: "var(--white)" }}>_</span>
          </span>
        </div>

        <div style={{ display: "flex", gap: "1rem", marginTop: "3rem", flexWrap: "wrap", animation: "fadeInUp 1s ease 0.7s both" }}>
          <a href="#work"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "1rem",
              letterSpacing: "0.15em",
              color: "var(--bg)",
              background: "var(--red)",
              padding: "1rem 2.5rem",
              textDecoration: "none",
              display: "inline-block",
              transition: "box-shadow 0.2s, transform 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 0 30px var(--red-glow)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}
          >
            VIEW WORK
          </a>
          <a href="#contact"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "1rem",
              letterSpacing: "0.15em",
              color: "var(--white)",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.2)",
              padding: "1rem 2.5rem",
              textDecoration: "none",
              display: "inline-block",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--red)"; e.currentTarget.style.color = "var(--red)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; e.currentTarget.style.color = "var(--white)"; }}
          >
            GET IN TOUCH
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute",
        bottom: "2rem",
        right: "2.5rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.5rem",
        animation: "fadeInUp 1s ease 1s both",
      }}>
        <span style={{ fontFamily: "'Space Mono'", fontSize: "0.6rem", letterSpacing: "0.2em", color: "var(--muted)", writingMode: "vertical-rl" }}>SCROLL</span>
        <div style={{ width: "1px", height: "60px", background: "linear-gradient(var(--red), transparent)" }} />
      </div>
    </section>
  );
}

function Ticker() {
  const items = ["3D DESIGN", "CHAOS", "DEVELOPMENT", "DARK ART", "RENDERING", "MOTION", "3D DESIGN", "CHAOS", "DEVELOPMENT", "DARK ART", "RENDERING", "MOTION"];
  return (
    <div style={{
      background: "var(--red)",
      padding: "0.75rem 0",
      overflow: "hidden",
      borderTop: "1px solid rgba(255,255,255,0.1)",
      borderBottom: "1px solid rgba(255,255,255,0.1)",
    }}>
      <div style={{
        display: "flex",
        gap: "3rem",
        animation: "ticker 20s linear infinite",
        width: "max-content",
        whiteSpace: "nowrap",
      }}>
        {items.map((item, i) => (
          <span key={i} style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "1rem",
            letterSpacing: "0.2em",
            color: "var(--bg)",
          }}>
            {item} <span style={{ opacity: 0.5 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" style={{ padding: "8rem 5vw", position: "relative", background: "rgba(17,17,17,0.88)" }}>
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: "400px", height: "400px",
        background: "radial-gradient(circle at top right, rgba(230,57,70,0.08) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "center" }}>
        <div>
          <div className="section-label reveal-left" style={{ marginBottom: "1rem" }}>&gt; ABOUT_ME.EXE</div>
          <h2 className="reveal-left" style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(3rem, 7vw, 6rem)",
            lineHeight: 0.9,
            letterSpacing: "0.02em",
            marginBottom: "2rem",
          }}>
            CHAOTIC<br />
            <span style={{ color: "var(--red)" }}>BY</span><br />
            DESIGN
          </h2>

          <div className="reveal" style={{ borderLeft: "2px solid var(--red)", paddingLeft: "1.5rem", marginBottom: "2rem" }}>
            <p style={{ color: "var(--muted)", lineHeight: "1.9", fontSize: "0.85rem", marginBottom: "1rem" }}>
              I'm Dodi Kencana Manik — a 3D artist and developer who operates somewhere between structured engineering and visual anarchy.
            </p>
            <p style={{ color: "var(--muted)", lineHeight: "1.9", fontSize: "0.85rem", marginBottom: "1rem" }}>
              I build things that don't look like everything else. Dark atmospheres, detailed models, and chaotic motion — that's the work.
            </p>
            <p style={{ color: "var(--muted)", lineHeight: "1.9", fontSize: "0.85rem" }}>
              Based in Indonesia. Available worldwide. Currently open for freelance projects and collaborations.
            </p>
          </div>

          <div className="reveal" style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
            {[["6+", "YEARS EXP."], ["40+", "PROJECTS"], ["20+", "CLIENTS"]].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: "2.5rem", color: "var(--red)" }}>{num}</div>
                <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--muted)" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal" style={{ position: "relative" }}>
          {/* Terminal card */}
          <div style={{
            background: "rgba(10,10,10,0.85)",
            border: "1px solid var(--border)",
            fontFamily: "'Space Mono', monospace",
            fontSize: "0.78rem",
          }}>
            <div style={{
              background: "var(--surface2)",
              padding: "0.75rem 1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              borderBottom: "1px solid var(--border)",
            }}>
              {["#e63946", "#ffbd2e", "#27c93f"].map(c => (
                <div key={c} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c }} />
              ))}
              <span style={{ color: "var(--muted)", marginLeft: "0.5rem", fontSize: "0.7rem" }}>dodi@portfolio:~</span>
            </div>
            <div style={{ padding: "1.5rem", lineHeight: "2" }}>
              {[
                { label: "name", value: '"Dodi Kencana Manik"' },
                { label: "role", value: '"3D Chaotic Developer"' },
                { label: "location", value: '"Indonesia, Earth"' },
                { label: "tools", value: '["Blender", "Cinema4D", "Unreal"]' },
                { label: "style", value: '"Dark. Raw. Chaotic."' },
                { label: "status", value: '"AVAILABLE_FOR_HIRE"' },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: "flex", gap: "0.5rem" }}>
                  <span style={{ color: "var(--muted)" }}>"</span>
                  <span style={{ color: "#7ec8e3" }}>{label}</span>
                  <span style={{ color: "var(--muted)" }}>":</span>
                  <span style={{ color: label === "status" ? "var(--red)" : "#a8cc8c" }}>{value}</span>
                </div>
              ))}
              <div style={{ marginTop: "0.5rem", color: "var(--red)" }}>
                <span style={{ color: "var(--muted)" }}>&gt; </span>status: READY
                <span className="cursor-blink">_</span>
              </div>
            </div>
          </div>
          {/* Decorative red corner */}
          <div style={{
            position: "absolute", bottom: "-10px", right: "-10px",
            width: "60px", height: "60px",
            border: "2px solid var(--red)",
            zIndex: -1,
          }} />
          <div style={{
            position: "absolute", top: "-10px", left: "-10px",
            width: "30px", height: "30px",
            background: "var(--red)",
            zIndex: -1,
          }} />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about > div > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}

function Work() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="work" style={{ padding: "8rem 5vw", background: "rgba(10,10,10,0.85)" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div className="section-label reveal-left" style={{ marginBottom: "1rem" }}>&gt; SELECTED_WORKS</div>
            <h2 className="reveal-left" style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(3rem, 8vw, 7rem)",
              lineHeight: 0.9,
            }}>
              PORTFOLIO
            </h2>
          </div>
          <p className="reveal" style={{ color: "var(--muted)", fontSize: "0.8rem", maxWidth: "280px", lineHeight: "1.8" }}>
            A selection of 3D work, VFX experiments, and dark digital art.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
          gap: "2px",
        }}>
          {PROJECTS.map((project, i) => (
            <div
              key={project.id}
              className="reveal"
              style={{
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
                transition: "transform 0.3s ease",
                transitionDelay: `${i * 0.05}s`,
              }}
              onMouseEnter={() => setActive(project.id)}
              onMouseLeave={() => setActive(null)}
            >
              <img
                src={project.img}
                alt={project.title}
                style={{
                  width: "100%",
                  aspectRatio: "4/3",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.5s ease, filter 0.3s ease",
                  transform: active === project.id ? "scale(1.05)" : "scale(1)",
                  filter: active === project.id ? "brightness(0.4)" : "brightness(0.85)",
                }}
              />
              {/* Overlay */}
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(10,10,10,0.95) 0%, transparent 60%)",
                transition: "opacity 0.3s",
                opacity: active === project.id ? 1 : 0.7,
              }} />

              {/* Red corner accent */}
              <div style={{
                position: "absolute",
                top: 0, left: 0,
                width: "4px",
                height: active === project.id ? "100%" : "0%",
                background: "var(--red)",
                transition: "height 0.4s ease",
              }} />

              {/* Content */}
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                  <span style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--red)", fontFamily: "'Space Mono'" }}>{project.category}</span>
                  <span style={{ fontSize: "0.65rem", color: "var(--muted)", fontFamily: "'Space Mono'" }}>{project.year}</span>
                </div>
                <h3 style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "1.6rem",
                  letterSpacing: "0.1em",
                  color: "var(--white)",
                  marginBottom: "0.5rem",
                }}>{project.title}</h3>
                <p style={{
                  fontSize: "0.72rem",
                  color: "var(--muted)",
                  lineHeight: "1.6",
                  opacity: active === project.id ? 1 : 0,
                  transform: active === project.id ? "translateY(0)" : "translateY(10px)",
                  transition: "opacity 0.3s, transform 0.3s",
                  marginBottom: "0.75rem",
                }}>{project.desc}</p>
                <div style={{
                  display: "flex", gap: "0.5rem", flexWrap: "wrap",
                  opacity: active === project.id ? 1 : 0,
                  transition: "opacity 0.3s 0.1s",
                }}>
                  {project.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: "0.6rem",
                      letterSpacing: "0.1em",
                      color: "var(--bg)",
                      background: "var(--red)",
                      padding: "2px 8px",
                      fontFamily: "'Space Mono'",
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          #work > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function Services() {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <section id="services" style={{ padding: "8rem 5vw", background: "rgba(17,17,17,0.88)", position: "relative" }}>
      <div style={{
        position: "absolute", bottom: 0, left: 0,
        width: "300px", height: "300px",
        background: "radial-gradient(circle at bottom left, rgba(230,57,70,0.1) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "5rem" }}>
          <div className="section-label reveal" style={{ marginBottom: "1rem" }}>&gt; SERVICES.LIST</div>
          <h2 className="reveal" style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(3rem, 8vw, 7rem)",
            lineHeight: 0.9,
          }}>
            WHAT I<br /><span style={{ color: "var(--red)" }}>BUILD</span>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1px", background: "var(--border)" }}>
          {SERVICES.map((service, i) => (
            <div
              key={service.id}
              className="reveal"
              style={{
                background: hover === service.id ? "var(--surface2)" : "var(--surface)",
                padding: "2.5rem",
                cursor: "pointer",
                transition: "background 0.2s",
                transitionDelay: `${i * 0.05}s`,
                borderLeft: hover === service.id ? "3px solid var(--red)" : "3px solid transparent",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={() => setHover(service.id)}
              onMouseLeave={() => setHover(null)}
            >
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "3.5rem",
                color: hover === service.id ? "rgba(230,57,70,0.12)" : "rgba(255,255,255,0.04)",
                position: "absolute",
                top: "1rem",
                right: "1.5rem",
                lineHeight: 1,
                transition: "color 0.2s",
              }}>{service.id}</div>

              <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--red)", fontFamily: "'Space Mono'", marginBottom: "1rem" }}>
                [{service.id}]
              </div>
              <h3 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "1.5rem",
                letterSpacing: "0.08em",
                marginBottom: "1rem",
                color: "var(--white)",
              }}>{service.title}</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.78rem", lineHeight: "1.8" }}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          #services > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function Skills() {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" style={{ padding: "8rem 5vw", background: "rgba(10,10,10,0.85)" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <div style={{ marginBottom: "5rem" }}>
          <div className="section-label reveal" style={{ marginBottom: "1rem" }}>&gt; SKILL_MATRIX.DAT</div>
          <h2 className="reveal" style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(3rem, 8vw, 7rem)",
            lineHeight: 0.9,
          }}>
            TOOLSET<br /><span style={{ color: "var(--red)" }}>& SKILLS</span>
          </h2>
        </div>

        <div ref={ref} style={{ display: "grid", gap: "1.8rem" }}>
          {SKILLS.map((skill, i) => (
            <div key={skill.name} className="reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                <span style={{ fontFamily: "'Space Mono'", fontSize: "0.8rem", letterSpacing: "0.1em", color: "var(--white)" }}>
                  {skill.name}
                </span>
                <span style={{ fontFamily: "'Bebas Neue'", fontSize: "1rem", color: "var(--red)" }}>
                  {skill.level}%
                </span>
              </div>
              <div style={{
                height: "3px",
                background: "var(--border)",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute",
                  left: 0, top: 0, bottom: 0,
                  background: `linear-gradient(90deg, var(--red), #ff4444)`,
                  width: animated ? `${skill.level}%` : "0%",
                  transition: `width 1.2s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.1}s`,
                  boxShadow: "0 0 8px var(--red-glow)",
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* Tech tags */}
        <div className="reveal" style={{ marginTop: "4rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          {["Three.js", "WebGL", "React", "Python", "GLSL", "FFmpeg", "DaVinci Resolve", "Premiere Pro", "Nuke", "Arnold", "V-Ray", "Octane"].map(tag => (
            <span key={tag} style={{
              fontFamily: "'Space Mono'",
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              color: "var(--muted)",
              border: "1px solid var(--border)",
              padding: "0.4rem 1rem",
              transition: "border-color 0.2s, color 0.2s",
              cursor: "default",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--red)"; e.currentTarget.style.color = "var(--red)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--muted)"; }}
            >{tag}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" style={{ padding: "8rem 5vw", background: "rgba(17,17,17,0.88)", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "600px", height: "600px",
        background: "radial-gradient(circle, rgba(230,57,70,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative" }}>
        <div style={{ marginBottom: "5rem", textAlign: "center" }}>
          <div className="section-label reveal" style={{ marginBottom: "1rem", justifyContent: "center", display: "flex" }}>&gt; ESTABLISH_CONNECTION</div>
          <h2 className="reveal" style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(3.5rem, 10vw, 9rem)",
            lineHeight: 0.85,
            letterSpacing: "0.02em",
          }}>
            LET'S<br />
            <span style={{ color: "var(--red)" }}>WORK</span><br />
            TOGETHER
          </h2>
        </div>

        {!sent ? (
          <form onSubmit={handleSubmit} className="reveal" style={{ display: "grid", gap: "1.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
              {[
                { key: "name", label: "YOUR NAME", type: "text", placeholder: "John Doe" },
                { key: "email", label: "EMAIL ADDRESS", type: "email", placeholder: "john@example.com" },
              ].map(field => (
                <div key={field.key}>
                  <label style={{ display: "block", fontFamily: "'Space Mono'", fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--red)", marginBottom: "0.5rem" }}>
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formState[field.key as keyof typeof formState]}
                    onChange={e => setFormState(p => ({ ...p, [field.key]: e.target.value }))}
                    required
                    style={{
                      width: "100%",
                      background: "rgba(10,10,10,0.85)",
                      border: "1px solid var(--border)",
                      color: "var(--white)",
                      padding: "1rem",
                      fontFamily: "'Space Mono'",
                      fontSize: "0.8rem",
                      outline: "none",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={e => (e.currentTarget.style.borderColor = "var(--red)")}
                    onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")}
                  />
                </div>
              ))}
            </div>

            <div>
              <label style={{ display: "block", fontFamily: "'Space Mono'", fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--red)", marginBottom: "0.5rem" }}>
                YOUR MESSAGE
              </label>
              <textarea
                placeholder="Tell me about your project..."
                value={formState.message}
                onChange={e => setFormState(p => ({ ...p, message: e.target.value }))}
                required
                rows={5}
                style={{
                  width: "100%",
                  background: "rgba(10,10,10,0.85)",
                  border: "1px solid var(--border)",
                  color: "var(--white)",
                  padding: "1rem",
                  fontFamily: "'Space Mono'",
                  fontSize: "0.8rem",
                  outline: "none",
                  resize: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={e => (e.currentTarget.style.borderColor = "var(--red)")}
                onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
              <div style={{ display: "flex", gap: "1.5rem" }}>
                {[
                  { label: "EMAIL", href: "mailto:dodi@example.com" },
                  { label: "INSTAGRAM", href: "#" },
                  { label: "BEHANCE", href: "#" },
                ].map(({ label, href }) => (
                  <a key={label} href={href} style={{ fontFamily: "'Space Mono'", fontSize: "0.65rem", letterSpacing: "0.15em", color: "var(--muted)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "var(--red)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
                  >{label}</a>
                ))}
              </div>
              <button
                type="submit"
                className="red-glow"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "1rem",
                  letterSpacing: "0.15em",
                  color: "var(--bg)",
                  background: "var(--red)",
                  border: "none",
                  padding: "1rem 2.5rem",
                  cursor: "pointer",
                  transition: "transform 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "none")}
              >
                SEND MESSAGE
              </button>
            </div>
          </form>
        ) : (
          <div className="reveal" style={{ textAlign: "center", padding: "4rem" }}>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: "3rem", color: "var(--red)", marginBottom: "1rem" }}>MESSAGE RECEIVED</div>
            <div style={{ fontFamily: "'Space Mono'", fontSize: "0.8rem", color: "var(--muted)" }}>
              &gt; transmission successful. will respond within 24h_
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 600px) {
          #contact form > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      background: "rgba(10,10,10,0.85)",
      borderTop: "1px solid var(--border)",
      padding: "2rem 5vw",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "1rem",
    }}>
      <div style={{ fontFamily: "'Bebas Neue'", fontSize: "1.1rem", letterSpacing: "0.1em" }}>
        DKM<span style={{ color: "var(--red)" }}>.</span>
      </div>
      <div style={{ fontFamily: "'Space Mono'", fontSize: "0.65rem", color: "var(--muted)", letterSpacing: "0.1em" }}>
        © 2024 DODI KENCANA MANIK — ALL RIGHTS RESERVED
      </div>
      <div style={{ fontFamily: "'Space Mono'", fontSize: "0.65rem", color: "var(--muted)" }}>
        <span style={{ color: "var(--red)" }}>&gt;</span> BASED IN INDONESIA
      </div>
    </footer>
  );
}

export default function Index() {
  useScrollReveal();

  return (
    <div style={{ background: "transparent", minHeight: "100vh", position: "relative", zIndex: 1 }}>
      <Navbar />
      <Hero />
      <Ticker />
      <About />
      <Work />
      <Services />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
