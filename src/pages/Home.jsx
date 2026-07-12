import { useEffect, useRef } from "react";
import FrontImage from "../assets/front.png";
import shopkeeperim from "../assets/shopkeper.png";
import cosmetic from "../assets/cosmetic.png";
import boxes from "../assets/box.png";
import counter from "../assets/conter2.png";
import coner1 from "../assets/coner.png";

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

const IMG = {
  storefront: FrontImage,
  shopkeeper: shopkeeperim,
  cosmetics: cosmetic,
  labeledBoxes: boxes,
  counterCloseup: counter,
  corner: coner1,
};

const MAP_EMBED = "https://maps.google.com/maps?q=28.6843747,77.4272554&z=17&output=embed";
const MAP_LINK = "https://maps.app.goo.gl/KvadKj9zfqS27qn7A";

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
  Sparkle: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 4 L13.4 10.6 L20 12 L13.4 13.4 L12 20 L10.6 13.4 L4 12 L10.6 10.6 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  ),
  Shield: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 3.5 L19 6.5 V11.5 C19 16 16 19 12 20.5 C8 19 5 16 5 11.5 V6.5 Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 12 L11.2 14.2 L15.3 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Percent: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="7.5" cy="7.5" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16.5" cy="16.5" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 18 L18 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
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
  Check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.2 12.3 L10.8 15 L15.8 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Pin: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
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
  Star: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2.5 L14.8 9 L21.8 9.6 L16.5 14.2 L18.1 21 L12 17.4 L5.9 21 L7.5 14.2 L2.2 9.6 L9.2 9 Z" />
    </svg>
  ),
  Bolt: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M13 2 L4 14h6l-1 8 9-12h-6l1-8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
};

/* =====================================================================
   HERO — badge row, headline, stats, hotline bar on the left; image in
   a rounded panel with floating "Open Now" + rating cards and soft
   blob shapes behind it, in the spirit of the reference layout.
===================================================================== */
const BADGES = [
  { Icon: Icon.Shield, label: "Licensed Pharmacy" },
  { Icon: Icon.Truck, label: "Free Delivery" },
  
];

function Hero() {
  const leftRef = useReveal();
  const imgRef = useReveal();

  return (
    <section className="hero">
      <div className="hero-blob hero-blob-a" aria-hidden="true" />
      <div className="hero-blob hero-blob-b" aria-hidden="true" />
      <div className="section-inner hero-grid">
        <div ref={leftRef} className="hero-copy reveal">
          <div className="badge-row">
            {BADGES.map((b) => (
              <span className="badge-pill" key={b.label}>
                <b.Icon className="badge-icon" />
                {b.label}
              </span>
            ))}
          </div>

          <h1 className="hero-title">
            Care That
            <span className="hero-title-accent"> Sihani Road</span>
            <br />Trusts Every Day
          </h1>

          <p className="hero-desc">
            English and Ayurvedic medicines, cosmetics, and everyday
            essentials — at honest prices, with free home delivery whenever
            you need it.
          </p>

          <div className="hero-stats">
            <div className="hero-stat"><b>15%</b><span>off on select items</span></div>
            <div className="hero-stat"><b>1000+</b><span>medicines in stock</span></div>
            <div className="hero-stat"><b>Free</b><span>home delivery</span></div>
          </div>

          <div className="hero-actions">
            <a href="tel:+919318409383" className="btn btn-primary">
              <Icon.Phone className="btn-icon" />
              <span>Call Now</span>
            </a>
            <a
              href="#contact"
              className="btn btn-ghost"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
            >
              View Location
              <Icon.Arrow className="btn-icon-trail" />
            </a>
          </div>

          <div className="hotline-bar">
            <span className="hotline-icon"><Icon.Bolt className="hotline-svg" /></span>
            <div>
              <span className="hotline-label">Need it urgently?</span>
              <b>+91 93184 09383</b>
            </div>
          </div>
        </div>

        <div ref={imgRef} className="hero-media reveal">
          <div className="hero-media-frame">
            <img src={IMG.storefront} alt="Siya Medical Store - shop front view" />
          </div>

          <div className="float-card float-card-top">
            <span className="float-dot" />
            <div>
              <b>Open Now</b>
              <span>Closes 11:30 PM</span>
            </div>
          </div>

          <div className="float-card float-card-bottom">
            <span className="float-stars">
            </span>
            <b></b>
            <span>500+ happy customers</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Gallery ---------- */
function GallerySection() {
  const tiles = [
    { src: IMG.shopkeeper, caption: "Owner at the billing counter", className: "gallery-tile gallery-tile-big" },
    { src: IMG.cosmetics, caption: "Cosmetics & healthcare section", className: "gallery-tile" },
    { src: IMG.labeledBoxes, caption: "Neatly organised medicine shelves", className: "gallery-tile" },
    { src: IMG.counterCloseup, caption: "Medicine counter", className: "gallery-tile gallery-tile-tall" },
    { src: IMG.corner, caption: "A corner of the store", className: "gallery-tile" },
  ];

  return (
    <section id="gallery" className="gallery">
      <div className="section-inner">
        <Reveal as="div" className="section-head">
          <span className="hero-kicker">Inside The Shop</span>
          <h2>A closer look at our store</h2>
        </Reveal>

        <div className="gallery-grid">
          {tiles.map((t, i) => (
            <Reveal as="figure" className={t.className} delay={i * 80} key={t.caption}>
              <img src={t.src} alt={t.caption} loading="lazy" />
              <figcaption>{t.caption}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const TRUST_ITEMS = [
  { Icon: Icon.Shield, title: "Genuine Medicines", desc: "Both English and Ayurvedic medicines, sourced from licensed suppliers." },
  { Icon: Icon.Percent, title: "Up to 15% Off", desc: "Straight discounts on select medicines and products, so treatment doesn't strain your pocket." },
  { Icon: Icon.Truck, title: "Free Home Delivery", desc: "Order and get it delivered to your door — no extra delivery charges." },
  { Icon: Icon.Check, title: "Cosmetics Too", desc: "Everyday cosmetics and healthcare products, right alongside your medicines." },
];

function TrustSection() {
  return (
    <section id="about" className="trust">
      <div className="section-inner">
        <Reveal as="div" className="section-head">
          <span className="hero-kicker">Why Siya Medical Store</span>
          <h2>The whole neighbourhood&apos;s trust, in one shop</h2>
        </Reveal>

        <div className="trust-grid">
          {TRUST_ITEMS.map((item, i) => (
            <Reveal as="article" className="trust-card" delay={i * 90} key={item.title}>
              <span className="trust-icon-wrap"><item.Icon className="trust-icon" /></span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const PRODUCTS = [
  { tag: "pink", Icon: Icon.Pill, name: "English Medicines", desc: "Everything from fever and cold-cough to long-term treatment essentials, always in stock." },
  { tag: "green", Icon: Icon.Leaf, name: "Ayurvedic Medicines", desc: "Trusted brands of Ayurvedic and herbal medicines and supplements." },
  { tag: "orange", Icon: Icon.Sparkle, name: "Cosmetics & Personal Care", desc: "Skin care, hair care, and everyday personal care products." },
];

function ProductsSection() {
  return (
    <section id="products" className="products">
      <div className="section-inner">
        <Reveal as="div" className="section-head">
          <span className="hero-kicker">Categories</span>
          <h2>Shop by what you need</h2>
        </Reveal>

        <div className="products-grid">
          {PRODUCTS.map((p, i) => (
            <Reveal as="article" className={`product-card tag-${p.tag}`} delay={i * 90} key={p.name}>
              <span className="product-tab" />
              <span className="product-icon"><p.Icon className="product-icon-svg" /></span>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function OwnerSection() {
  return (
    <section className="owner">
      <div className="owner-pattern" aria-hidden="true" />
      <div className="section-inner owner-inner">
        <Reveal as="div" className="owner-photo reveal">
          <img src={IMG.shopkeeper} alt="Mayank Sanu - Owner, Siya Medical Store" />
        </Reveal>
        <Reveal as="div" className="owner-text reveal" delay={100}>
          <span className="owner-role">Shop Owner</span>
          <h3>Mayank Sanu</h3>
          <p>Serving the Sihani Road, Ghaziabad community for years — with the right advice, the right medicine, and the right price.</p>
        </Reveal>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section id="contact" className="location">
      <div className="section-inner">
        <Reveal as="div" className="section-head">
          <span className="hero-kicker">Visit or Reach Us</span>
          <h2>Walk in, or give us a call</h2>
        </Reveal>
      </div>

      <Reveal as="div" className="location-map-wrap">
        <div className="location-map-full">
          <iframe
            title="Siya Medical Store location on map"
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="location-card">
          <p className="location-card-desc">
            Easy to find right on Sihani Road, in the heart of the city — call anytime, our team is always available.
          </p>

          <ul className="location-list">
            <li>
              <span className="location-list-icon"><Icon.Pin className="loc-icon" /></span>
              <span><strong>Address</strong><em>Shop No. 324/B, Sihani Road, Ghaziabad, UP 201003</em></span>
            </li>
            <li>
              <span className="location-list-icon"><Icon.Clock className="loc-icon" /></span>
              <span><strong>Hours</strong><em>Open daily · 7 AM – 11:30 PM</em></span>
            </li>
            <li>
              <span className="location-list-icon"><Icon.Phone className="loc-icon" /></span>
              <span><strong>Phone</strong><em>+91 93184 09383</em></span>
            </li>
            <li>
              <span className="location-list-icon"><Icon.Truck className="loc-icon" /></span>
              <span><strong>Delivery</strong><em>Free home delivery available</em></span>
            </li>
          </ul>

          <div className="location-card-actions">
            <a href="tel:+919318409383" className="btn btn-primary btn-block">
              <Icon.Phone className="btn-icon" />
              <span>Call Now</span>
            </a>
            <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-block">
              Get Directions
              <Icon.Arrow className="btn-icon-trail" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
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

function Home() {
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
  --pink: #d46a8f;
  --green: #2f9e63;
  --orange: #d6852f;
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
.medishop p { margin: 0; color: var(--ink-soft); line-height: 1.7; }
.medishop a { text-decoration: none; color: inherit; }
.medishop ul { list-style: none; margin: 0; padding: 0; }
.medishop img { display: block; max-width: 100%; }
.medishop em { font-style: normal; }
.medishop svg { display: block; }

.section-inner { max-width: 1220px; margin: 0 auto; padding: 0 clamp(20px, 4vw, 48px); position: relative; z-index: 1; }

.reveal { opacity: 0; transform: translateY(22px); transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1); }
.reveal.is-visible { opacity: 1; transform: translate(0,0); }
@media (prefers-reduced-motion: reduce) { .reveal { transition: none; opacity: 1; transform: none; } }

.hero-kicker { font-family: var(--font-sans); font-size: 0.76rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--brand); }
.section-head { display: flex; flex-direction: column; gap: 10px; margin-bottom: clamp(36px, 6vw, 58px); }
.section-head h2 { font-size: clamp(1.65rem, 3.4vw, 2.4rem); }

/* ---------- Buttons ---------- */
.btn { display: inline-flex; align-items: center; gap: 10px; padding: 14px 26px; border-radius: 999px; font-weight: 700; font-size: 0.95rem; min-height: 50px; transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, color 0.2s ease; border: 1.5px solid transparent; white-space: nowrap; font-family: var(--font-sans); }
.btn-icon { width: 18px; height: 18px; flex-shrink: 0; }
.btn-icon-trail { width: 16px; height: 16px; flex-shrink: 0; transition: transform 0.2s ease; }
.btn:hover .btn-icon-trail { transform: translateX(3px); }
.btn-primary { background: var(--brand); color: #fff; box-shadow: 0 12px 26px -10px rgba(41, 84, 214, 0.55); }
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 16px 32px -10px rgba(41, 84, 214, 0.6); }
.btn-ghost { border-color: var(--line); color: var(--brand-dark); justify-content: center; background: #fff; }
.btn-ghost:hover { border-color: var(--brand); color: var(--brand); }
.btn-block { width: 100%; justify-content: center; }

/* ---------- Hero ---------- */
.hero { position: relative; background: var(--paper-soft); overflow: hidden; padding: clamp(48px, 7vw, 76px) 0 clamp(56px, 8vw, 96px); }
.hero-blob { position: absolute; border-radius: 50%; filter: blur(2px); pointer-events: none; opacity: 0.55; }
.hero-blob-a { width: 460px; height: 460px; background: radial-gradient(circle, var(--brand-light), transparent 70%); top: -140px; right: -80px; }
.hero-blob-b { width: 320px; height: 320px; background: radial-gradient(circle, #fdeccb, transparent 70%); bottom: -100px; left: -60px; }

.hero-grid { position: relative; display: grid; grid-template-columns: 1.05fr 0.95fr; gap: clamp(28px, 5vw, 56px); align-items: center; }
.hero-copy { display: flex; flex-direction: column; gap: 22px; }

.badge-row { display: flex; gap: 10px; flex-wrap: wrap; }
.badge-pill { display: inline-flex; align-items: center; gap: 7px; background: #fff; border: 1px solid var(--line); border-radius: 999px; padding: 8px 14px; font-size: 0.76rem; font-weight: 600; color: var(--brand-dark); box-shadow: 0 1px 2px rgba(16,19,28,0.04); }
.badge-icon { width: 15px; height: 15px; color: var(--brand); flex-shrink: 0; }

.hero-title { font-size: clamp(2.2rem, 4.6vw, 3.3rem); line-height: 1.14; }
.hero-title-accent { color: var(--brand); }
.hero-desc { max-width: 480px; font-size: 1.02rem; }

.hero-stats { display: flex; gap: clamp(22px, 4vw, 36px); flex-wrap: wrap; }
.hero-stat b { display: block; font-family: var(--font-display); font-size: 1.5rem; color: var(--brand-dark); font-weight: 800; }
.hero-stat span { font-size: 0.78rem; color: var(--ink-soft); }

.hero-actions { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }

.hotline-bar { display: flex; align-items: center; gap: 14px; background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 14px 18px; max-width: 340px; box-shadow: 0 4px 14px rgba(16,19,28,0.04); }
.hotline-icon { width: 40px; height: 40px; border-radius: 50%; background: var(--brand-light); color: var(--brand); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.hotline-svg { width: 18px; height: 18px; }
.hotline-label { display: block; font-size: 0.72rem; color: var(--ink-soft); }
.hotline-bar b { font-family: var(--font-display); font-size: 0.98rem; color: var(--brand-dark); }

.hero-media { position: relative; }
.hero-media-frame { position: relative; border-radius: 28px; overflow: hidden; aspect-ratio: 4/4.6; box-shadow: 0 30px 60px -24px rgba(23, 34, 79, 0.32); }
.hero-media-frame img { width: 100%; height: 100%; object-fit: cover; object-position: center 25%; }

.float-card { position: absolute; background: #fff; border-radius: 16px; padding: 12px 16px; box-shadow: 0 16px 34px rgba(16,19,28,0.16); display: flex; align-items: center; gap: 10px; z-index: 2; }
.float-card-top { top: 22px; right: -18px; }
.float-dot { width: 9px; height: 9px; border-radius: 50%; background: #2fbf6e; flex-shrink: 0; box-shadow: 0 0 0 4px rgba(47,191,110,0.16); }
.float-card-top b { display: block; font-family: var(--font-display); font-size: 0.86rem; color: var(--brand-dark); }
.float-card-top span { font-size: 0.72rem; color: var(--ink-soft); }
.float-card-bottom { left: -18px; bottom: 26px; flex-direction: column; align-items: flex-start; gap: 4px; }
.float-stars { display: flex; gap: 2px; color: var(--gold); }
.float-star { width: 13px; height: 13px; }
.float-card-bottom b { font-family: var(--font-display); font-size: 1.1rem; color: var(--brand-dark); }
.float-card-bottom span { font-size: 0.72rem; color: var(--ink-soft); }

/* ---------- Gallery ---------- */
.gallery { padding: clamp(64px, 9vw, 108px) 0; background: var(--paper); }
.gallery-grid { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 210px; gap: 16px; }
.gallery-tile { position: relative; margin: 0; overflow: hidden; border-radius: var(--radius); grid-column: span 1; grid-row: span 1; box-shadow: 0 1px 2px rgba(16,19,28,0.05); }
.gallery-tile-big { grid-column: span 2; grid-row: span 2; }
.gallery-tile-tall { grid-row: span 2; }
.gallery-tile img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s cubic-bezier(0.16,1,0.3,1); }
.gallery-tile:hover img { transform: scale(1.06); }
.gallery-tile figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 16px 18px; font-family: var(--font-sans); font-size: 0.78rem; font-weight: 600; color: #ffffff; background: linear-gradient(0deg, rgba(16,19,28,0.72), transparent); }

/* ---------- Trust ---------- */
.trust { padding: clamp(64px, 9vw, 108px) 0; background: var(--paper-tint); }
.trust-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.trust-card { background: #fff; border: 1px solid var(--line); border-radius: var(--radius); padding: 28px 24px; transition: transform 0.25s ease, box-shadow 0.25s ease; }
.trust-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px -18px rgba(16,19,28,0.16); }
.trust-icon-wrap { width: 46px; height: 46px; border-radius: 14px; background: var(--brand-light); display: flex; align-items: center; justify-content: center; color: var(--brand); margin-bottom: 16px; }
.trust-icon { width: 21px; height: 21px; }
.trust-card h3 { font-size: 1.02rem; margin-bottom: 8px; }
.trust-card p { font-size: 0.9rem; }

/* ---------- Products ---------- */
.products { padding: clamp(64px, 9vw, 108px) 0; background: var(--paper); }
.products-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.product-card { position: relative; padding: 40px 30px 32px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--paper-soft); display: flex; flex-direction: column; gap: 12px; transition: transform 0.25s ease, box-shadow 0.25s ease; overflow: hidden; }
.product-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px -18px rgba(16,19,28,0.2); }
.product-tab { position: absolute; top: 0; left: 28px; width: 46px; height: 8px; border-radius: 0 0 6px 6px; }
.tag-pink .product-tab { background: var(--pink); }
.tag-green .product-tab { background: var(--green); }
.tag-orange .product-tab { background: var(--orange); }
.product-icon { width: 46px; height: 46px; border-radius: 14px; display: flex; align-items: center; justify-content: center; margin-top: 4px; background: #fff; }
.tag-pink .product-icon { color: var(--pink); }
.tag-green .product-icon { color: var(--green); }
.tag-orange .product-icon { color: var(--orange); }
.product-icon-svg { width: 22px; height: 22px; }
.product-card h3 { font-size: 1.14rem; }
.product-card p { font-size: 0.92rem; }

/* ---------- Owner ---------- */
.owner { position: relative; padding: clamp(56px, 8vw, 90px) 0; background: var(--brand-dark); overflow: hidden; }
.owner-pattern { position: absolute; inset: 0; background-image: radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px); background-size: 22px 22px; pointer-events: none; }
.owner-inner { display: flex; align-items: center; gap: 34px; flex-wrap: wrap; }
.owner-photo { width: 124px; height: 124px; border-radius: 50%; overflow: hidden; flex-shrink: 0; border: 3px solid var(--gold); box-shadow: 0 12px 30px rgba(0,0,0,0.32); }
.owner-photo img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
.owner-text h3 { color: #fff; font-size: 1.3rem; margin-bottom: 6px; }
.owner-text p { color: rgba(255,255,255,0.72); max-width: 560px; font-size: 0.95rem; }
.owner-role { color: var(--gold); font-weight: 700; font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px; display: block; font-family: var(--font-sans); }

/* ---------- Location ---------- */
.location { padding: clamp(70px, 10vw, 118px) 0 clamp(90px, 12vw, 140px); background: var(--paper-tint); }
.location .section-head { margin-bottom: 40px; }
.location-map-wrap { position: relative; max-width: 1220px; margin: 0 auto; padding: 0 clamp(20px, 4vw, 48px); }
.location-map-full { height: clamp(300px, 44vw, 440px); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; background: var(--brand-dark); }
.location-map-full iframe { width: 100%; height: 100%; border: 0; display: block; }
.location-card { position: relative; margin: clamp(-64px, -8vw, -84px) auto 0; width: min(560px, calc(100% - 24px)); background: #fff; border: 1px solid var(--line); border-radius: var(--radius); box-shadow: 0 26px 54px rgba(16,19,28,0.14); padding: clamp(26px, 4vw, 38px); display: flex; flex-direction: column; gap: 6px; }
.location-card-desc { margin-bottom: 8px; font-size: 0.94rem; }
.location-list { display: flex; flex-direction: column; margin: 6px 0 26px; }
.location-list li { display: flex; align-items: flex-start; gap: 14px; padding: 14px 0; border-top: 1px solid var(--line); }
.location-list li:last-child { border-bottom: 1px solid var(--line); }
.location-list-icon { width: 34px; height: 34px; border-radius: 10px; background: var(--brand-light); color: var(--brand); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.loc-icon { width: 16px; height: 16px; }
.location-list strong { display: block; font-family: var(--font-sans); font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--brand); margin-bottom: 2px; }
.location-list em { color: var(--ink); font-size: 0.94rem; font-weight: 500; }
.location-card-actions { display: flex; gap: 12px; flex-wrap: wrap; }
.location-card-actions .btn { flex: 1; min-width: 150px; }

/* ---------- Footer ---------- */
.footer { background: #fff; border-top: 1px solid var(--line); padding: 30px 0; }
.footer-inner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px; }
.footer-brand { font-family: var(--font-display); font-weight: 700; font-size: 1.05rem; color: var(--brand-dark); }
.footer p { color: var(--ink-soft); font-size: 0.8rem; }

/* ---------- Sticky mobile call bar ---------- */
.mobile-call-bar { display: none; }

/* ============ Responsive ============ */
@media (max-width: 1024px) {
  .products-grid { grid-template-columns: repeat(2, 1fr); }
  .trust-grid { grid-template-columns: repeat(2, 1fr); }
  .gallery-grid { grid-auto-rows: 180px; }
}
@media (max-width: 900px) {
  .hero-grid { grid-template-columns: 1fr; }
  .hero-media { order: -1; max-width: 420px; margin: 0 auto; }
  .gallery-grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 200px; }
  .gallery-tile-big { grid-column: span 2; grid-row: span 1; }
  .gallery-tile-tall { grid-row: span 1; }
  .location-map-full { height: 300px; }
}
@media (max-width: 720px) {
  .products-grid { grid-template-columns: 1fr; }
  .trust-grid { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .hero-title { font-size: 1.9rem; }
  .hero-actions { flex-direction: column; align-items: stretch; }
  .hero-actions .btn { width: 100%; justify-content: center; }
  .hero-stats { gap: 18px 26px; }
  .float-card-top { right: 4px; }
  .float-card-bottom { left: 4px; }
  .gallery-grid { grid-template-columns: 1fr; grid-auto-rows: 220px; }
  .gallery-tile-big, .gallery-tile-tall { grid-column: span 1; grid-row: span 1; }
  .location-map-wrap { padding: 0 16px; }
  .location-card { width: calc(100% - 8px); margin-top: -40px; padding: 22px 18px; }
  .location-card-actions { flex-direction: column; }
  .location-card-actions .btn { width: 100%; }
  .footer-inner { flex-direction: column; text-align: center; }
  .section-inner { padding: 0 18px; }

  .mobile-call-bar {
    display: flex; align-items: center; justify-content: center; gap: 10px;
    position: fixed; left: 12px; right: 12px; bottom: 12px; z-index: 60;
    background: var(--brand); color: #fff; font-weight: 700; font-size: 0.9rem;
    padding: 14px 18px; border-radius: 999px; box-shadow: 0 14px 30px -8px rgba(41, 84, 214, 0.55);
  }
  .mobile-call-icon { width: 18px; height: 18px; flex-shrink: 0; }
  .location { padding-bottom: clamp(70px, 10vw, 118px); }
  .footer { padding-bottom: 90px; }
}
@media (max-width: 380px) {
  .hero-title { font-size: 1.7rem; }
  .hero-stat b { font-size: 1.25rem; }
}
      `}</style>
      <div className="medishop" id="top">
        <Hero />
        <GallerySection />
        <TrustSection />
        <ProductsSection />
        <OwnerSection />
        <LocationSection />
        <Footer />
        <MobileCallBar />
      </div>
    </>
  );
}

export default Home;
