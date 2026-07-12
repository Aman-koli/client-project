import { useEffect, useRef, useState } from "react";
import shopkeeperim from "../assets/shopkeper.png";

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

const MAP_EMBED = "https://maps.google.com/maps?q=28.6843747,77.4272554&z=17&output=embed";
const MAP_LINK = "https://maps.app.goo.gl/KvadKj9zfqS27qn7A";

const WHATSAPP_NUMBER = "919318409383";
const WHATSAPP_MESSAGE = "Hi Siya Medical Store, I'd like to ask about a medicine/order.";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const Icon = {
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
  Truck: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M3 7h10v9H3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M13 10h4l3 3v3h-7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="7" cy="18" r="1.7" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="18" r="1.7" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Send: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M4 12 L20 4 L13 20 L11 13 L4 12Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.2 12.3 L10.8 15 L15.8 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Shield: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 3.5 L19 6.5 V11.5 C19 16 16 19 12 20.5 C8 19 5 16 5 11.5 V6.5 Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 12 L11.2 14.2 L15.3 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Star: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2.5 L14.8 9 L21.8 9.6 L16.5 14.2 L18.1 21 L12 17.4 L5.9 21 L7.5 14.2 L2.2 9.6 L9.2 9 Z" />
    </svg>
  ),
  WhatsApp: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12.02 2.5c-5.26 0-9.53 4.27-9.53 9.53 0 1.68.44 3.31 1.28 4.75L2.5 21.5l4.86-1.28a9.5 9.5 0 0 0 4.66 1.19h.01c5.26 0 9.53-4.27 9.53-9.53 0-2.54-1-4.93-2.79-6.73a9.47 9.47 0 0 0-6.75-2.65Zm0 17.44h-.01a7.9 7.9 0 0 1-4.03-1.1l-.29-.17-2.88.76.77-2.81-.19-.29a7.9 7.9 0 0 1-1.2-4.2c0-4.37 3.55-7.92 7.93-7.92 2.12 0 4.1.83 5.6 2.33a7.86 7.86 0 0 1 2.32 5.6c0 4.37-3.56 7.9-7.93 7.9Zm4.34-5.93c-.24-.12-1.4-.7-1.62-.77-.22-.08-.37-.12-.53.12-.16.24-.6.77-.74.93-.14.16-.27.18-.5.06-.24-.12-1-.37-1.9-1.17-.7-.63-1.18-1.4-1.31-1.64-.14-.24-.01-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.53-1.29-.73-1.76-.19-.46-.39-.4-.53-.4h-.45c-.16 0-.42.06-.64.3-.22.24-.84.83-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.11 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.4-.57 1.6-1.13.2-.55.2-1.03.14-1.13-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  ),
};

const BADGES = [
  { Icon: Icon.Shield, label: "Licensed Pharmacy" },
  { Icon: Icon.Truck, label: "Free Delivery" },
  
];

function ContactHero() {
  const ref = useReveal();
  return (
    <section className="c-hero">
      <div className="c-hero-blob c-hero-blob-a" aria-hidden="true" />
      <div className="c-hero-blob c-hero-blob-b" aria-hidden="true" />
      <div className="section-inner">
        <div ref={ref} className="c-hero-copy reveal">
          <div className="badge-row">
            {BADGES.map((b) => (
              <span className="badge-pill" key={b.label}>
                <b.Icon className="badge-icon" />
                {b.label}
              </span>
            ))}
          </div>
          <h1 className="c-hero-title">
            Talk to us,
            <span className="c-hero-title-accent"> we&apos;re one call away</span>
          </h1>
          <p className="c-hero-desc">
            Questions about a medicine, a delivery, or just want to say hello —
            reach out and Siya Medical Store will get back to you the same day.
          </p>
        </div>
      </div>
    </section>
  );
}

const CONTACT_INFO = [
  { Icon: Icon.Pin, label: "Address", value: "Shop No. 324/B, Sihani Road, Ghaziabad, UP 201003" },
  { Icon: Icon.Phone, label: "Phone", value: "+91 93184 09383" },
  { Icon: Icon.WhatsApp, label: "WhatsApp", value: "+91 93184 09383" },
  { Icon: Icon.Clock, label: "Hours", value: "Open daily · 7 AM – 11:30 PM" },
  { Icon: Icon.Truck, label: "Delivery", value: "Free home delivery available" },
];

function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="c-form-success">
        <span className="c-form-success-icon"><Icon.Check className="c-success-svg" /></span>
        <h3>Message received</h3>
        <p>Thanks, {form.name.split(" ")[0]}. We&apos;ll call you back shortly at {form.phone}.</p>
      </div>
    );
  }

  return (
    <form className="c-form" onSubmit={handleSubmit}>
      <div className="c-field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" placeholder="e.g. Rahul Sharma" value={form.name} onChange={handleChange} required />
      </div>
      <div className="c-field">
        <label htmlFor="phone">Phone number</label>
        <input id="phone" name="phone" type="tel" placeholder="e.g. 98765 43210" value={form.phone} onChange={handleChange} required />
      </div>
      <div className="c-field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={4} placeholder="Tell us what you need — a medicine, a delivery, anything." value={form.message} onChange={handleChange} />
      </div>
      <button type="submit" className="btn btn-primary btn-block">
        <Icon.Send className="btn-icon" />
        <span>Send Message</span>
      </button>
    </form>
  );
}

function ContactSection() {
  return (
    <section id="contact-form" className="c-main">
      <div className="section-inner c-main-grid">
        <Reveal as="div" className="c-info reveal">
          <span className="hero-kicker">Contact Details</span>
          <h2>Reach out any way that suits you</h2>
          <p className="c-info-desc">
            Whether it&apos;s an urgent medicine or a routine order, our team at
            Sihani Road is ready to help — by phone, in person, or right here.
          </p>

          <ul className="c-info-list">
            {CONTACT_INFO.map((item) => (
              <li key={item.label}>
                <span className="location-list-icon"><item.Icon className="loc-icon" /></span>
                <span><strong>{item.label}</strong><em>{item.value}</em></span>
              </li>
            ))}
          </ul>

          <div className="c-info-actions">
            <a href="tel:+919318409383" className="btn btn-primary">
              <Icon.Phone className="btn-icon" />
              <span>Call Now</span>
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <Icon.WhatsApp className="btn-icon" />
              <span>Chat on WhatsApp</span>
            </a>
            <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Get Directions
              <Icon.Arrow className="btn-icon-trail" />
            </a>
          </div>
        </Reveal>

        <Reveal as="div" className="c-form-card reveal" delay={100}>
          <div className="c-form-card-top">
            <div className="c-form-avatar">
              <img src={shopkeeperim} alt="Siya Medical Store" />
            </div>
            <div>
              <h3>Send us a message</h3>
              <p>We usually reply within the hour.</p>
            </div>
          </div>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

function ContactMap() {
  return (
    <section className="c-map-section">
      <Reveal as="div" className="c-map-wrap reveal">
        <div className="c-map-full">
          <iframe
            title="Siya Medical Store location on map"
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </Reveal>
    </section>
  );
}

function ContactFooter() {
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
    <div className="mobile-bar-group">
      <a href="tel:+919318409383" className="mobile-call-bar">
        <Icon.Phone className="mobile-call-icon" />
        <span>Call</span>
      </a>
      <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="mobile-whatsapp-bar">
        <Icon.WhatsApp className="mobile-call-icon" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

function Contact() {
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
  --whatsapp: #25d366;
  --whatsapp-dark: #128c4a;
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

.badge-row { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 4px; }
.badge-pill { display: inline-flex; align-items: center; gap: 7px; background: #fff; border: 1px solid var(--line); border-radius: 999px; padding: 8px 14px; font-size: 0.76rem; font-weight: 600; color: var(--brand-dark); box-shadow: 0 1px 2px rgba(16,19,28,0.04); }
.badge-icon { width: 15px; height: 15px; color: var(--brand); flex-shrink: 0; }

/* ---------- Buttons ---------- */
.btn { display: inline-flex; align-items: center; gap: 10px; padding: 14px 26px; border-radius: 999px; font-weight: 700; font-size: 0.95rem; min-height: 50px; transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, color 0.2s ease; border: 1.5px solid transparent; white-space: nowrap; cursor: pointer; }
.btn-icon { width: 18px; height: 18px; flex-shrink: 0; }
.btn-icon-trail { width: 16px; height: 16px; flex-shrink: 0; transition: transform 0.2s ease; }
.btn:hover .btn-icon-trail { transform: translateX(3px); }
.btn-primary { background: var(--brand); color: #fff; box-shadow: 0 12px 26px -10px rgba(41, 84, 214, 0.55); }
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 16px 32px -10px rgba(41, 84, 214, 0.6); }
.btn-whatsapp { background: var(--whatsapp); color: #fff; box-shadow: 0 12px 26px -10px rgba(37, 211, 102, 0.55); }
.btn-whatsapp:hover { transform: translateY(-2px); background: var(--whatsapp-dark); box-shadow: 0 16px 32px -10px rgba(37, 211, 102, 0.6); }
.btn-ghost { border-color: var(--line); color: var(--brand-dark); justify-content: center; background: #fff; }
.btn-ghost:hover { border-color: var(--brand); color: var(--brand); }
.btn-block { width: 100%; justify-content: center; }

/* ---------- Contact hero ---------- */
.c-hero { position: relative; background: var(--paper-soft); overflow: hidden; padding: clamp(56px, 9vw, 96px) 0 clamp(48px, 7vw, 76px); }
.c-hero-blob { position: absolute; border-radius: 50%; pointer-events: none; opacity: 0.55; }
.c-hero-blob-a { width: 380px; height: 380px; background: radial-gradient(circle, var(--brand-light), transparent 70%); top: -120px; right: -60px; }
.c-hero-blob-b { width: 260px; height: 260px; background: radial-gradient(circle, #fdeccb, transparent 70%); bottom: -80px; left: -40px; }
.c-hero-copy { position: relative; max-width: 640px; display: flex; flex-direction: column; gap: 20px; }
.c-hero-title { font-size: clamp(2rem, 4.4vw, 3rem); line-height: 1.14; }
.c-hero-title-accent { color: var(--brand); }
.c-hero-desc { max-width: 480px; font-size: 1.02rem; }

/* ---------- Main contact grid ---------- */
.c-main { padding: clamp(64px, 9vw, 108px) 0; background: var(--paper); }
.c-main-grid { display: grid; grid-template-columns: 1fr 1.05fr; gap: clamp(36px, 5vw, 64px); align-items: start; }
.c-info h2 { font-size: clamp(1.5rem, 2.8vw, 1.9rem); margin: 10px 0 14px; }
.c-info-desc { max-width: 460px; margin-bottom: 26px; }
.c-info-list { display: flex; flex-direction: column; margin-bottom: 28px; }
.c-info-list li { display: flex; align-items: flex-start; gap: 14px; padding: 14px 0; border-top: 1px solid var(--line); }
.c-info-list li:last-child { border-bottom: 1px solid var(--line); }
.location-list-icon { width: 34px; height: 34px; border-radius: 10px; background: var(--brand-light); color: var(--brand); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.loc-icon { width: 16px; height: 16px; }
.c-info-list strong { display: block; font-family: var(--font-sans); font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--brand); margin-bottom: 2px; }
.c-info-list em { color: var(--ink); font-size: 0.94rem; font-weight: 500; }
.c-info-actions { display: flex; gap: 14px; flex-wrap: wrap; }

/* ---------- Form card ---------- */
.c-form-card { background: var(--paper-tint); border: 1px solid var(--line); border-radius: var(--radius); padding: clamp(26px, 3.4vw, 36px); }
.c-form-card-top { display: flex; align-items: center; gap: 14px; margin-bottom: 22px; }
.c-form-avatar { width: 48px; height: 48px; border-radius: 50%; overflow: hidden; flex-shrink: 0; border: 2px solid var(--gold); }
.c-form-avatar img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
.c-form-card-top h3 { font-size: 1.05rem; margin-bottom: 2px; }
.c-form-card-top p { font-size: 0.84rem; }

.c-form { display: flex; flex-direction: column; gap: 16px; }
.c-field { display: flex; flex-direction: column; gap: 6px; }
.c-field label { font-family: var(--font-sans); font-size: 0.76rem; font-weight: 600; letter-spacing: 0.03em; color: var(--ink); }
.c-field input, .c-field textarea { font-family: var(--font-sans); font-size: 0.95rem; color: var(--ink); background: #fff; border: 1.5px solid var(--line); border-radius: 12px; padding: 12px 14px; resize: vertical; transition: border-color 0.2s ease, box-shadow 0.2s ease; }
.c-field input:focus, .c-field textarea:focus { outline: none; border-color: var(--brand); box-shadow: 0 0 0 3px rgba(41, 84, 214, 0.14); }

.c-form-success { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding: 12px 4px; }
.c-form-success-icon { width: 46px; height: 46px; border-radius: 50%; background: #fff; color: var(--brand); display: flex; align-items: center; justify-content: center; margin-bottom: 4px; }
.c-success-svg { width: 22px; height: 22px; }
.c-form-success h3 { font-size: 1.15rem; }
.c-form-success p { font-size: 0.94rem; }

/* ---------- Map ---------- */
.c-map-section { padding: 0 0 clamp(70px, 9vw, 108px); background: var(--paper); }
.c-map-wrap { max-width: 1220px; margin: 0 auto; padding: 0 clamp(20px, 4vw, 48px); }
.c-map-full { height: clamp(280px, 38vw, 400px); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; background: var(--brand-dark); }
.c-map-full iframe { width: 100%; height: 100%; border: 0; display: block; }

/* ---------- Footer ---------- */
.footer { background: #fff; border-top: 1px solid var(--line); padding: 30px 0; }
.footer-inner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px; }
.footer-brand { font-family: var(--font-display); font-weight: 700; font-size: 1.05rem; color: var(--brand-dark); }
.footer p { color: var(--ink-soft); font-size: 0.8rem; }

/* ---------- Sticky mobile call bar ---------- */
.mobile-bar-group { display: none; }

/* ============ Responsive ============ */
@media (max-width: 900px) {
  .c-main-grid { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .c-hero { padding: 44px 0 32px; }
  .c-hero-title { font-size: 1.8rem; }
  .c-info-actions { flex-direction: column; align-items: stretch; }
  .c-info-actions .btn { width: 100%; justify-content: center; }
  .c-form-card { padding: 22px 18px; }
  .footer-inner { flex-direction: column; text-align: center; }
  .section-inner { padding: 0 18px; }

  .mobile-bar-group {
    display: flex; gap: 10px;
    position: fixed; left: 12px; right: 12px; bottom: 12px; z-index: 60;
  }
  .mobile-call-bar, .mobile-whatsapp-bar {
    flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px;
    color: #fff; font-weight: 700; font-size: 0.9rem;
    padding: 14px 12px; border-radius: 999px;
  }
  .mobile-call-bar { background: var(--brand); box-shadow: 0 14px 30px -8px rgba(41, 84, 214, 0.55); }
  .mobile-whatsapp-bar { background: var(--whatsapp); box-shadow: 0 14px 30px -8px rgba(37, 211, 102, 0.55); }
  .mobile-call-icon { width: 18px; height: 18px; flex-shrink: 0; }
  .c-map-section, .footer { padding-bottom: 90px; }
}
      `}</style>
      <div className="medishop" id="top">
        <ContactHero />
        <ContactSection />
        <ContactMap />
        <ContactFooter />
        <MobileCallBar />
      </div>
    </>
  );
}

export default Contact;