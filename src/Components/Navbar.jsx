import { useState } from "react";
import { Link } from "react-router-dom";

const IconMail = (p) => (
  <svg viewBox="0 0 24 24" fill="none" {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M4.5 7 L12 12.5 L19.5 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconPhone = (p) => (
  <svg viewBox="0 0 24 24" fill="none" {...p}>
    <path d="M6 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3c0 1-1 1.8-2 1.6C10 17.8 6.2 14 5.4 6.5c-.1-1 .7-2 1.6-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);
const IconMenu = (p) => (
  <svg viewBox="0 0 24 24" fill="none" {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
const IconClose = (p) => (
  <svg viewBox="0 0 24 24" fill="none" {...p}>
    <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <style>{`
.site-header {
  --brand: #2954d6;
  --brand-dark: #17224f;
  --brand-light: #eaf0ff;
  --ink: #10131c;
  --ink-soft: #5c6479;
  --line: #e5e9f3;
  --font-display: "Plus Jakarta Sans", "Inter", sans-serif;
  --font-sans: "Inter", sans-serif;
  font-family: var(--font-sans);
  position: sticky;
  top: 0;
  z-index: 100;
}
.site-header *, .site-header *::before, .site-header *::after { box-sizing: border-box; }
.site-header a { text-decoration: none; }

.topbar {
  background: var(--brand-dark);
  color: rgba(255,255,255,0.86);
  font-size: 0.78rem;
}
.topbar-inner {
  max-width: 1320px;
  margin: 0 auto;
  padding: 9px 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.topbar-left { display: flex; align-items: center; gap: 22px; }
.topbar-item { display: flex; align-items: center; gap: 7px; color: rgba(255,255,255,0.86); }
.topbar-icon { width: 14px; height: 14px; flex-shrink: 0; color: #8fa8f5; }
.topbar-right { font-size: 0.74rem; letter-spacing: 0.03em; color: rgba(255,255,255,0.6); }

.site-nav { background: #fff; border-bottom: 1px solid var(--line); }
.site-nav-inner {
  max-width: 1320px;
  margin: 0 auto;
  padding: 16px 48px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 24px;
}
.site-nav-logo {
  display: flex;
  align-items: center;
  gap: 9px;
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--brand-dark);
  white-space: nowrap;
}
.site-nav-logo-mark {
  width: 34px; height: 34px; border-radius: 10px;
  background: var(--brand);
  color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  flex-shrink: 0;
}
.site-nav-links { display: flex; gap: 34px; justify-content: center; }
.site-nav-links a {
  font-family: var(--font-sans);
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--ink);
  padding: 6px 2px;
  border-bottom: 2px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.site-nav-links a:hover { color: var(--brand); border-bottom-color: var(--brand); }
.site-nav-cta {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--brand);
  color: #fff;
  font-family: var(--font-sans);
  font-size: 0.86rem;
  font-weight: 700;
  padding: 11px 20px;
  border-radius: 999px;
  box-shadow: 0 10px 22px -10px rgba(41, 84, 214, 0.6);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  white-space: nowrap;
}
.site-nav-cta:hover { transform: translateY(-2px); box-shadow: 0 14px 26px -10px rgba(41, 84, 214, 0.65); }
.site-nav-cta svg { width: 15px; height: 15px; }

.site-nav-burger { display: none; background: none; border: none; padding: 6px; color: var(--brand-dark); cursor: pointer; }
.site-nav-burger svg { width: 24px; height: 24px; }

.mobile-panel { display: none; }

@media (max-width: 860px) {
  .topbar-left .topbar-item:nth-child(2) { display: none; }
  .site-nav-links { display: none; }
  .site-nav-cta { display: none; }
  .site-nav-burger { display: inline-flex; }
  .site-nav-inner { grid-template-columns: auto auto; }

  .mobile-panel {
    display: ${open ? "flex" : "none"};
    flex-direction: column;
    background: #fff;
    border-bottom: 1px solid var(--line);
    padding: 8px 20px 18px;
    gap: 4px;
  }
  .mobile-panel a {
    font-family: var(--font-sans);
    font-size: 0.98rem;
    font-weight: 600;
    color: var(--ink);
    padding: 12px 4px;
    border-bottom: 1px solid var(--line);
  }
  .mobile-panel .site-nav-cta {
    display: inline-flex;
    justify-content: center;
    margin-top: 12px;
  }
}
@media (max-width: 560px) {
  .topbar-inner { padding: 8px 18px; }
  .site-nav-inner { padding: 14px 18px; }
  .topbar-item span { display: none; }
}
      `}</style>

      <header className="site-header">
        <div className="topbar">
          <div className="topbar-inner">
            <div className="topbar-left">
              <span className="topbar-item">
                <IconPhone className="topbar-icon" />
                <span>+91 93184 09383</span>
              </span>
              <span className="topbar-item">
                <IconMail className="topbar-icon" />
                <span>Sihani Road, Ghaziabad</span>
              </span>
            </div>
            <span className="topbar-right">Open daily · 7AM – 11:30 PM</span>
          </div>
        </div>

        <nav className="site-nav">
          <div className="site-nav-inner">
            <Link to="/" className="site-nav-logo">
              <span className="site-nav-logo-mark">S</span>
              Siya Medical Store
            </Link>

            <div className="site-nav-links">
              <Link to="/">Home</Link>
              <Link to="/About">About</Link>
              <Link to="/Contact">Contact</Link>
            </div>

            <a href="tel:+919318409383" className="site-nav-cta">
              <IconPhone />
              Call Now
            </a>

            <button className="site-nav-burger" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
              {open ? <IconClose /> : <IconMenu />}
            </button>
          </div>

          <div className="mobile-panel">
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/About" onClick={() => setOpen(false)}>About</Link>
            <Link to="/Contact" onClick={() => setOpen(false)}>Contact</Link>
            <a href="tel:+919318409383" className="site-nav-cta" onClick={() => setOpen(false)}>
              <IconPhone />
              Call Now
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Navbar;
