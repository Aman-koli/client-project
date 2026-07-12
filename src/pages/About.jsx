import { useEffect, useRef } from "react";
import shopkeeperim from "../assets/shopkeper.png";
import FrontImage from "../assets/front.png";

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

const Icon = {
  Pill: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="3.5" y="9.5" width="17" height="7" rx="3.5" transform="rotate(-35 12 13)" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.8 9.5 L14.2 16.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  Leaf: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M5 19c0-8 5-13 14-13 0 9-5 13-14 13Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M5 19c3-4 6-6.5 12-11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  Shield: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 3.5 L19 6.5 V11.5 C19 16 16 19 12 20.5 C8 19 5 16 5 11.5 V6.5 Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 12 L11.2 14.2 L15.3 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Heart: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 20.2 C6 15.8 3 12.4 3 8.7 3 6 5.1 3.9 7.8 3.9c1.6 0 3.1.8 4.2 2.1 1.1-1.3 2.6-2.1 4.2-2.1 2.7 0 4.8 2.1 4.8 4.8 0 3.7-3 7.1-9 11.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  Truck: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M3 7h10v9H3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M13 10h4l3 3v3h-7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="7" cy="18" r="1.7" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="18" r="1.7" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  Phone: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M6 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3c0 1-1 1.8-2 1.6C10 17.8 6.2 14 5.4 6.5c-.1-1 .7-2 1.6-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Quote: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M9 8.5c-2.4 0-4 1.9-4 4.4 0 2.3 1.5 3.9 3.5 3.9.3 2-1 3.6-3 4.2l.6 1.4c3.1-.8 5.3-3.4 5.3-6.9 0-3.7-1.2-7-2.4-7Zm9 0c-2.4 0-4 1.9-4 4.4 0 2.3 1.5 3.9 3.5 3.9.3 2-1 3.6-3 4.2l.6 1.4c3.1-.8 5.3-3.4 5.3-6.9 0-3.7-1.2-7-2.4-7Z" fill="currentColor" />
    </svg>
  ),
  Star: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2.5 L14.8 9 L21.8 9.6 L16.5 14.2 L18.1 21 L12 17.4 L5.9 21 L7.5 14.2 L2.2 9.6 L9.2 9 Z" />
    </svg>
  ),
};

const BADGES = [
  { Icon: Icon.Shield, label: "Licensed Pharmacy" },
  { Icon: Icon.Heart, label: "Family Run" },
  { Icon: Icon.Star, label: "4.9/5 Rated" },
];

function AboutHero() {
  const copyRef = useReveal();
  const panelRef = useReveal();

  return (
    <section className="a-hero">
      <div className="a-hero-blob a-hero-blob-a" aria-hidden="true" />
      <div className="a-hero-blob a-hero-blob-b" aria-hidden="true" />
      <div className="section-inner a-hero-grid">
        <div ref={copyRef} className="a-hero-copy reveal">
          <div className="badge-row">
            {BADGES.map((b) => (
              <span className="badge-pill" key={b.label}>
                <b.Icon className="badge-icon" />
                {b.label}
              </span>
            ))}
          </div>

          <h1 className="a-hero-title">
            Care That Sihani
            <span className="a-hero-title-accent"> Road Trusts.</span>
          </h1>
          <p className="a-hero-desc">
            For years, Siya Medical Store has been more than a shop selling
            medicines — it&apos;s the first place people turn to when
            something feels wrong, and the neighbours they trust to get it
            right.
          </p>
          <div className="hero-actions">
            <a href="tel:+919318409383" className="btn btn-primary">
              <Icon.Phone className="btn-icon" />
              <span>Call the Store</span>
            </a>
            <a
              href="#story"
              className="btn btn-ghost"
              onClick={(e) => { e.preventDefault(); document.getElementById("story")?.scrollIntoView({ behavior: "smooth" }); }}
            >
              Read Our Story
              <Icon.Arrow className="btn-icon-trail" />
            </a>
          </div>
        </div>

        <div ref={panelRef} className="a-hero-panel-wrap reveal">
          <div className="a-hero-panel">
            <img src={shopkeeperim} alt="Mayank Sanu, owner of Siya Medical Store, at the counter" />
          </div>
          <div className="float-card float-card-badge">
            <span className="float-dot" />
            <div>
              <b>Trusted</b>
              <span>Neighbourhood Pharmacy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section id="story" className="a-story">
      <div className="section-inner a-story-grid">
        <Reveal as="div" className="a-story-media reveal">
          <img src={FrontImage} alt="Siya Medical Store storefront on Sihani Road" />
          <div className="a-story-media-caption">Sihani Road, Ghaziabad</div>
        </Reveal>

        <Reveal as="div" className="a-story-copy reveal" delay={100}>
          <span className="hero-kicker">How It Started</span>
          <h2>A small counter, a simple promise</h2>
          <p>
            Siya Medical Store began as a single counter on Sihani Road, run
            with one idea in mind — that good medicine and good advice
            shouldn&apos;t be hard to find, or heavy on the pocket. What
            started as a modest shelf of everyday essentials has grown, order
            by order and conversation by conversation, into a store the whole
            neighbourhood now walks to without a second thought.
          </p>
          <p>
            Every jar and box on our shelves is chosen the same way it was on
            day one: with a customer&apos;s actual need in mind, not just
            what sells. That&apos;s why you&apos;ll find both English
            medicines and trusted Ayurvedic alternatives standing side by
            side, along with the cosmetics and everyday care products people
            ask for in the same breath as their prescriptions.
          </p>
          <p>
            The name Siya carries a personal meaning for the family behind
            the counter, and that sense of family is exactly what we try to
            bring to every customer who walks in — whether it&apos;s a first
            visit or the hundredth.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const MILESTONES = [
  { n: "01", title: "The First Counter", text: "Siya Medical Store opens its doors on Sihani Road with a small stock of everyday essentials and a big promise: honest advice, every time." },
  { n: "02", title: "Growing the Shelves", text: "As trust in the neighbourhood grew, so did our range — Ayurvedic medicines, cosmetics, and healthcare essentials joined the counter." },
  { n: "03", title: "Home Delivery Begins", text: "To help elderly residents and busy families alike, we started offering free home delivery across the neighbourhood." },
  { n: "04", title: "Today", text: "1000+ medicines in stock, a steady stream of regulars, and the same commitment we started with — care first, business second." },
];

function TimelineSection() {
  return (
    <section className="a-timeline">
      <div className="section-inner">
        <Reveal as="div" className="section-head">
          <span className="hero-kicker">Our Journey</span>
          <h2>From one counter to a neighbourhood staple</h2>
        </Reveal>

        <div className="a-timeline-list">
          {MILESTONES.map((m, i) => (
            <Reveal as="article" className="a-timeline-row" delay={i * 90} key={m.n}>
              <span className="a-timeline-num">{m.n}</span>
              <div className="a-timeline-body">
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function OwnerSpotlight() {
  return (
    <section className="a-owner">
      <div className="a-owner-pattern" aria-hidden="true" />
      <div className="section-inner a-owner-grid">
        <Reveal as="div" className="a-owner-photo reveal">
          <img src={shopkeeperim} alt="Mayank Sanu, owner of Siya Medical Store" />
        </Reveal>
        <Reveal as="div" className="a-owner-copy reveal" delay={100}>
          <span className="a-owner-quote-icon"><Icon.Quote className="a-quote-svg" /></span>
          <p className="a-owner-quote">
            People don&apos;t just come here for medicine — they come here
            because they know someone will actually listen. That&apos;s the
            one thing I never want this shop to lose, no matter how big it
            gets.
          </p>
          <div className="a-owner-name">
            <b>Mayank Sanu</b>
            <span>Owner, Siya Medical Store</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const VALUES = [
  { Icon: Icon.Shield, title: "Genuine, Always", desc: "Every medicine on our shelf is sourced from licensed suppliers — no shortcuts, no exceptions." },
  { Icon: Icon.Heart, title: "Advice Before Sale", desc: "We'd rather point you to the right product than the expensive one. That's how trust is built, one visit at a time." },
  { Icon: Icon.Leaf, title: "Both Worlds", desc: "English and Ayurvedic medicines side by side, so you can choose what actually works for you." },
  { Icon: Icon.Truck, title: "We Come To You", desc: "Free home delivery, because getting to a pharmacy shouldn't be another thing to worry about when you're unwell." },
];

function ValuesSection() {
  return (
    <section className="a-values">
      <div className="section-inner">
        <Reveal as="div" className="section-head">
          <span className="hero-kicker">What We Stand For</span>
          <h2>The values behind the counter</h2>
        </Reveal>

        <div className="a-values-grid">
          {VALUES.map((v, i) => (
            <Reveal as="article" className="a-value-card" delay={i * 90} key={v.title}>
              <span className="a-value-icon"><v.Icon className="a-value-svg" /></span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STATS = [
  { value: "1000+", label: "Medicines in stock" },
  { value: "15%", label: "Off on select items" },
  { value: "Free", label: "Home delivery" },
  { value: "7AM–11:30PM", label: "Open every single day" },
];

function StatsStrip() {
  return (
    <section className="a-stats">
      <div className="section-inner a-stats-grid">
        {STATS.map((s, i) => (
          <Reveal as="div" className="a-stat" delay={i * 80} key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="a-cta">
      <div className="section-inner a-cta-inner">
        <Reveal as="div" className="a-cta-copy reveal">
          <h2>Come say hello on Sihani Road</h2>
          <p>Walk in, call ahead, or send us a message — however you reach out, we're glad to help.</p>
        </Reveal>
        <Reveal as="div" className="a-cta-actions reveal" delay={100}>
          <a href="tel:+919318409383" className="btn btn-primary">
            <Icon.Phone className="btn-icon" />
            <span>Call Now</span>
          </a>
          <a href="/Contact" className="btn btn-ghost">
            Get Directions
            <Icon.Arrow className="btn-icon-trail" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function AboutFooter() {
  return (
    <footer className="footer">
      <div className="section-inner footer-inner">
        <span className="footer-brand">Siya Medical Store</span>
        <p>© {new Date().getFullYear()} Siya Medical Store · Sihani Road, Ghaziabad · Mayank Sanu · 93184 09383</p>
      </div>
    </footer>
  );
}

function MobileCallBar() {
  return (
    <a href="tel:+919318409383" className="mobile-call-bar">
      <Icon.Phone className="mobile-call-icon" />
      <span>Call Siya Medical Store · 93184 09383</span>
    </a>
  );
}

function About() {
  return (
    <>
      <style>{`
@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap");

.medishop {
  --ink: #10131c;
  --ink-soft: #5c6479;
  --paper: #ffffff;
  --paper-soft: #f6f8fc;
  --paper-tint: #eef2fb;
  --line: #e5e9f3;
  --brand: #2954d6;
  --brand-dark: #17224f;
  --brand-light: #eaf0ff;
  --gold: #f2a71b;
  --red: #e0472c;
  --font-display: "Plus Jakarta Sans", "Inter", sans-serif;
  --font-sans: "Inter", sans-serif;
  --radius: 20px;

  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  font-size: 16px;
  position: relative;
}
.medishop *, .medishop *::before, .medishop *::after { box-sizing: border-box; }
.medishop h1, .medishop h2, .medishop h3 {
  font-family: var(--font-display);
  color: var(--brand-dark);
  margin: 0;
  font-weight: 700;
  letter-spacing: -0.015em;
}
.medishop p { margin: 0; color: var(--ink-soft); line-height: 1.75; }
.medishop a { text-decoration: none; color: inherit; }
.medishop img { display: block; max-width: 100%; }
.medishop em { font-style: normal; }
.medishop svg { display: block; }

.section-inner { max-width: 1220px; margin: 0 auto; padding: 0 clamp(20px, 4vw, 48px); position: relative; z-index: 1; }
.section-head { display: flex; flex-direction: column; gap: 10px; margin-bottom: clamp(36px, 6vw, 54px); }
.section-head h2 { font-size: clamp(1.6rem, 3.2vw, 2.2rem); }

.reveal { opacity: 0; transform: translateY(22px); transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1); }
.reveal.is-visible { opacity: 1; transform: translate(0,0); }
@media (prefers-reduced-motion: reduce) { .reveal { transition: none; opacity: 1; transform: none; } }

.hero-kicker { font-family: var(--font-sans); font-size: 0.76rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--brand); }

/* ---------- Buttons ---------- */
.btn { display: inline-flex; align-items: center; gap: 10px; padding: 14px 26px; border-radius: 999px; font-weight: 700; font-size: 0.95rem; min-height: 50px; transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, color 0.2s ease; border: 1.5px solid transparent; white-space: nowrap; }
.btn-icon { width: 18px; height: 18px; flex-shrink: 0; }
.btn-icon-trail { width: 16px; height: 16px; flex-shrink: 0; transition: transform 0.2s ease; }
.btn:hover .btn-icon-trail { transform: translateX(3px); }
.btn-primary { background: var(--brand); color: #fff; box-shadow: 0 12px 26px -10px rgba(41, 84, 214, 0.55); }
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 16px 32px -10px rgba(41, 84, 214, 0.6); }
.btn-ghost { border-color: var(--line); color: var(--brand-dark); justify-content: center; background: #fff; }
.btn-ghost:hover { border-color: var(--brand); color: var(--brand); }

/* ---------- About hero ---------- */
.a-hero { position: relative; background: var(--paper-soft); overflow: hidden; padding: clamp(56px, 8vw, 92px) 0 clamp(70px, 9vw, 110px); }
.a-hero-blob { position: absolute; border-radius: 50%; pointer-events: none; opacity: 0.55; }
.a-hero-blob-a { width: 420px; height: 420px; background: radial-gradient(circle, var(--brand-light), transparent 70%); top: -120px; right: -60px; }
.a-hero-blob-b { width: 300px; height: 300px; background: radial-gradient(circle, #fdeccb, transparent 70%); bottom: -90px; left: -50px; }

.a-hero-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: clamp(28px, 5vw, 56px); align-items: center; }
.a-hero-copy { display: flex; flex-direction: column; gap: 22px; }

.badge-row { display: flex; gap: 10px; flex-wrap: wrap; }
.badge-pill { display: inline-flex; align-items: center; gap: 7px; background: #fff; border: 1px solid var(--line); border-radius: 999px; padding: 8px 14px; font-size: 0.76rem; font-weight: 600; color: var(--brand-dark); box-shadow: 0 1px 2px rgba(16,19,28,0.04); }
.badge-icon { width: 15px; height: 15px; color: var(--brand); flex-shrink: 0; }

.a-hero-title { font-size: clamp(2.2rem, 4.6vw, 3.4rem); line-height: 1.1; }
.a-hero-title-accent { color: var(--brand); }
.a-hero-desc { max-width: 460px; font-size: 1.02rem; }
.hero-actions { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }

.a-hero-panel-wrap { position: relative; }
.a-hero-panel { position: relative; aspect-ratio: 4 / 5; border-radius: 32px; overflow: hidden; background: linear-gradient(155deg, var(--brand-light) 0%, var(--brand) 60%, var(--brand-dark) 100%); box-shadow: 0 30px 60px -20px rgba(23,34,79,0.32); }
.a-hero-panel img { width: 100%; height: 100%; object-fit: cover; object-position: top center; }

.float-card { position: absolute; background: #fff; border-radius: 16px; padding: 12px 16px; box-shadow: 0 16px 34px rgba(16,19,28,0.16); display: flex; align-items: center; gap: 10px; z-index: 2; }
.float-card-badge { left: -18px; bottom: 24px; max-width: 190px; }
.float-dot { width: 9px; height: 9px; border-radius: 50%; background: #2fbf6e; flex-shrink: 0; box-shadow: 0 0 0 4px rgba(47,191,110,0.16); }
.float-card-badge b { display: block; font-family: var(--font-display); font-size: 0.92rem; color: var(--brand-dark); }
.float-card-badge span { font-size: 0.72rem; color: var(--ink-soft); }

/* ---------- Story ---------- */
.a-story { padding: clamp(64px, 9vw, 108px) 0; background: var(--paper); }
.a-story-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: clamp(32px, 5vw, 60px); align-items: center; }
.a-story-media { position: relative; border-radius: var(--radius); overflow: hidden; box-shadow: 0 20px 40px -18px rgba(16,19,28,0.22); }
.a-story-media img { width: 100%; height: 100%; object-fit: cover; aspect-ratio: 4/3; }
.a-story-media-caption { position: absolute; left: 16px; bottom: 16px; background: rgba(23,34,79,0.68); backdrop-filter: blur(4px); color: #fff; font-size: 0.72rem; font-family: var(--font-sans); padding: 7px 14px; border-radius: 999px; }
.a-story-copy h2 { font-size: clamp(1.6rem, 3.2vw, 2.2rem); margin: 10px 0 16px; }
.a-story-copy p { margin-bottom: 14px; max-width: 560px; }
.a-story-copy p:last-child { margin-bottom: 0; }

/* ---------- Timeline ---------- */
.a-timeline { padding: clamp(64px, 9vw, 108px) 0; background: var(--paper-tint); }
.a-timeline-list { display: flex; flex-direction: column; }
.a-timeline-row { display: grid; grid-template-columns: 64px 1fr; gap: 24px; padding: 26px 0; border-top: 1px solid var(--line); }
.a-timeline-list .a-timeline-row:last-child { border-bottom: 1px solid var(--line); }
.a-timeline-num { font-family: var(--font-display); font-size: 1.3rem; font-weight: 800; color: var(--brand); }
.a-timeline-body h3 { font-size: 1.08rem; margin-bottom: 6px; }
.a-timeline-body p { max-width: 560px; font-size: 0.95rem; }

/* ---------- Owner spotlight ---------- */
.a-owner { position: relative; padding: clamp(64px, 9vw, 108px) 0; background: var(--brand-dark); overflow: hidden; }
.a-owner-pattern { position: absolute; inset: 0; background-image: radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px); background-size: 22px 22px; pointer-events: none; }
.a-owner-grid { display: grid; grid-template-columns: 0.6fr 1.4fr; gap: clamp(28px, 5vw, 52px); align-items: center; }
.a-owner-photo { border-radius: 50%; overflow: hidden; aspect-ratio: 1/1; border: 3px solid var(--gold); box-shadow: 0 20px 44px rgba(0,0,0,0.32); max-width: 240px; }
.a-owner-photo img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
.a-owner-quote-icon { color: var(--gold); display: block; margin-bottom: 10px; }
.a-quote-svg { width: 34px; height: 34px; }
.a-owner-quote { font-family: var(--font-display); font-size: clamp(1.15rem, 2.2vw, 1.5rem); color: #fff; line-height: 1.5; max-width: 640px; margin-bottom: 20px; font-weight: 600; }
.a-owner-name { display: flex; flex-direction: column; gap: 2px; }
.a-owner-name b { color: #fff; font-family: var(--font-display); font-size: 1.02rem; }
.a-owner-name span { color: var(--gold); font-size: 0.8rem; letter-spacing: 0.04em; text-transform: uppercase; }

/* ---------- Values ---------- */
.a-values { padding: clamp(64px, 9vw, 108px) 0; background: var(--paper); }
.a-values-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.a-value-card { padding: 30px 24px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--paper-soft); transition: transform 0.25s ease, box-shadow 0.25s ease; }
.a-value-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px -18px rgba(16,19,28,0.2); }
.a-value-icon { width: 44px; height: 44px; border-radius: 14px; background: var(--brand-light); color: var(--brand); display: flex; align-items: center; justify-content: center; margin-bottom: 14px; }
.a-value-svg { width: 20px; height: 20px; }
.a-value-card h3 { font-size: 1.02rem; margin-bottom: 8px; }
.a-value-card p { font-size: 0.9rem; }

/* ---------- Stats ---------- */
.a-stats { padding: clamp(40px, 6vw, 60px) 0; background: var(--paper-tint); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.a-stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; text-align: center; }
.a-stat { display: flex; flex-direction: column; gap: 4px; }
.a-stat b { font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2rem); color: var(--brand); font-weight: 800; }
.a-stat span { font-size: 0.8rem; color: var(--ink-soft); }

/* ---------- CTA ---------- */
.a-cta { padding: clamp(60px, 8vw, 96px) 0; background: var(--paper); }
.a-cta-inner { display: flex; align-items: center; justify-content: space-between; gap: 28px; flex-wrap: wrap; padding: clamp(32px, 5vw, 48px); background: var(--paper-soft); border: 1px solid var(--line); border-radius: var(--radius); }
.a-cta-copy h2 { font-size: clamp(1.4rem, 2.8vw, 1.9rem); margin-bottom: 8px; }
.a-cta-copy p { max-width: 420px; }
.a-cta-actions { display: flex; gap: 14px; flex-wrap: wrap; }

/* ---------- Footer ---------- */
.footer { background: #fff; border-top: 1px solid var(--line); padding: 30px 0; }
.footer-inner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px; }
.footer-brand { font-family: var(--font-display); font-weight: 700; font-size: 1.05rem; color: var(--brand-dark); }
.footer p { color: var(--ink-soft); font-size: 0.8rem; }

/* ---------- Sticky mobile call bar ---------- */
.mobile-call-bar { display: none; }

/* ============ Responsive ============ */
@media (max-width: 1024px) {
  .a-values-grid { grid-template-columns: repeat(2, 1fr); }
  .a-stats-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 900px) {
  .a-hero-grid { grid-template-columns: 1fr; }
  .a-hero-panel-wrap { order: -1; max-width: 340px; margin: 0 auto; }
  .a-story-grid { grid-template-columns: 1fr; }
  .a-owner-grid { grid-template-columns: 1fr; text-align: center; }
  .a-owner-photo { margin: 0 auto; }
  .a-owner-quote { margin-left: auto; margin-right: auto; }
}
@media (max-width: 720px) {
  .a-values-grid { grid-template-columns: 1fr; }
  .a-cta-inner { flex-direction: column; text-align: center; }
  .a-cta-actions { justify-content: center; }
}
@media (max-width: 560px) {
  .a-hero-title { font-size: 1.9rem; }
  .hero-actions { flex-direction: column; align-items: stretch; }
  .hero-actions .btn { width: 100%; justify-content: center; }
  .a-stats-grid { grid-template-columns: 1fr 1fr; gap: 20px 16px; }
  .footer-inner { flex-direction: column; text-align: center; }
  .section-inner { padding: 0 18px; }

  .mobile-call-bar {
    display: flex; align-items: center; justify-content: center; gap: 10px;
    position: fixed; left: 12px; right: 12px; bottom: 12px; z-index: 60;
    background: var(--brand); color: #fff; font-weight: 700; font-size: 0.9rem;
    padding: 14px 18px; border-radius: 999px; box-shadow: 0 14px 30px -8px rgba(41, 84, 214, 0.55);
  }
  .mobile-call-icon { width: 18px; height: 18px; flex-shrink: 0; }
  .a-cta, .footer { padding-bottom: 90px; }
}
      `}</style>
      <div className="medishop" id="top">
        <AboutHero />
        <StorySection />
        <TimelineSection />
        <OwnerSpotlight />
        <ValuesSection />
        <StatsStrip />
        <CtaSection />
        <AboutFooter />
        <MobileCallBar />
      </div>
    </>
  );
}

export default About;
