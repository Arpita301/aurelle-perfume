"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  CONFIG  (Navbar + Footer come from the root layout, not here)      */
/* ------------------------------------------------------------------ */

// Change to "/images/scene-liquid-gold.png" if you keep the PNG
const BG_IMAGE = "/images/scene-liquid-gold.png";

const SUBJECTS = [
  "Fragrance Inquiry",
  "Order Assistance",
  "Shipping & Returns",
  "Press & Collaborations",
  "Something Else",
];

// Placeholder details - replace with real information
const CONTACT_ITEMS = [
  { icon: MapPin, title: "Visit Us", text: "Discover the world of AURELLE.", detail: "12 Rue de la Paix, Paris, France" },
  { icon: Mail, title: "Email Us", text: "Our team is always ready to assist you.", detail: "hello@aurelle.com" },
  { icon: Phone, title: "Call Us", text: "Speak directly with our customer care team.", detail: "+00 000 000 0000" },
];

/* ------------------------------------------------------------------ */
/*  SMALL REUSABLE PIECES                                              */
/* ------------------------------------------------------------------ */

function GoldButton({ children, href, className = "", ...props }) {
  const classes = `group relative inline-flex items-center justify-center overflow-hidden
    border border-[#d9b66b] bg-gradient-to-r from-[#b8893b] via-[#e8cf94] to-[#b8893b]
    px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.3em] text-black
    shadow-[0_0_24px_rgba(217,182,107,0.25)] transition-all duration-500
    hover:shadow-[0_0_40px_rgba(217,182,107,0.55)] disabled:cursor-not-allowed disabled:opacity-60 ${className}`;

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {/* shimmer sweep */}
      <span className="pointer-events-none absolute inset-y-0 -left-full z-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[400%]" />
    </>
  );

  return href ? (
    <Link href={href} className={classes} {...props}>
      {inner}
    </Link>
  ) : (
    <button className={classes} {...props}>
      {inner}
    </button>
  );
}

function Reveal({ children, delay = 0, y = 30, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function GoldLine({ className = "", delay = 0 }) {
  return (
    <motion.span
      className={`block h-px origin-left bg-gradient-to-r from-[#d9b66b] via-[#f1dfb0] to-transparent ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, delay, ease: "easeOut" }}
    />
  );
}

function GoldParticles({ count = 36 }) {
  const [particles, setParticles] = useState([]);

  // generated after mount to avoid hydration mismatch
  useEffect(() => {
    setParticles(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        dx: (Math.random() - 0.5) * 80,
        dy: -30 - Math.random() * 90,
        duration: 8 + Math.random() * 10,
        delay: Math.random() * 6,
      }))
    );
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#f1dfb0]"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 10px 2px rgba(232,190,100,0.6)",
          }}
          animate={{ x: [0, p.dx, 0], y: [0, p.dy, 0], opacity: [0, 0.9, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  CONTACT FORM                                                       */
/* ------------------------------------------------------------------ */

const INITIAL = { name: "", email: "", phone: "", subject: "", message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email address.";
  if (v.phone && !/^[+\d][\d\s\-()]{6,17}$/.test(v.phone)) e.phone = "Please enter a valid phone number.";
  if (!v.subject) e.subject = "Please choose a subject.";
  if (v.message.trim().length < 10) e.message = "Your message should be at least 10 characters.";
  return e;
}

const fieldBase =
  "w-full border border-[#d9b66b]/30 bg-black/30 px-4 py-3 text-sm text-[#f6f0e4] placeholder:text-[#f6f0e4]/40 outline-none transition-all duration-300 focus:border-[#e8cf94] focus:bg-black/50 focus:shadow-[0_0_18px_rgba(217,182,107,0.35)]";

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] uppercase tracking-[0.25em] text-[#d9b66b]">{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1 block text-xs text-[#f0a46b]"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

function ContactForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    // TODO: replace with a real API call when the backend is ready
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  const reset = () => {
    setValues(INITIAL);
    setErrors({});
    setSent(false);
  };

  return (
    <div className="relative overflow-hidden border border-[#d9b66b]/40 bg-black/40 p-6 shadow-[0_0_60px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-9">
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#d9b66b]/10 via-transparent to-transparent" />

      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex min-h-[460px] flex-col items-center justify-center text-center"
          >
            <svg viewBox="0 0 80 80" className="h-24 w-24" fill="none">
              <motion.circle
                cx="40" cy="40" r="36" stroke="#d9b66b" strokeWidth="1.5"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              />
              <motion.path
                d="M24 41 L35 52 L57 29" stroke="#f1dfb0" strokeWidth="3"
                strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
              />
            </svg>
            <h3 className="mt-6 font-serif text-3xl text-[#f6f0e4]">Message Sent</h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#f6f0e4]/70">
              Thank you, {values.name.split(" ")[0]}. A member of the AURELLE team will be in touch shortly.
            </p>
            <button
              onClick={reset}
              className="mt-8 text-xs uppercase tracking-[0.3em] text-[#d9b66b] underline-offset-8 transition hover:text-[#f1dfb0] hover:underline"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            exit={{ opacity: 0 }}
            className="relative space-y-5"
          >
            <Field label="Full Name" error={errors.name}>
              <input name="name" value={values.name} onChange={onChange} placeholder="Your full name" className={fieldBase} />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Email Address" error={errors.email}>
                <input type="email" name="email" value={values.email} onChange={onChange} placeholder="you@example.com" className={fieldBase} />
              </Field>
              <Field label="Phone Number" error={errors.phone}>
                <input type="tel" name="phone" value={values.phone} onChange={onChange} placeholder="+00 000 000 0000" className={fieldBase} />
              </Field>
            </div>
            <Field label="Subject" error={errors.subject}>
              <select name="subject" value={values.subject} onChange={onChange} className={`${fieldBase} appearance-none`}>
                <option value="" className="bg-black">Select a subject</option>
                {SUBJECTS.map((s) => (
                  <option key={s} value={s} className="bg-black">{s}</option>
                ))}
              </select>
            </Field>
            <Field label="Your Message" error={errors.message}>
              <textarea name="message" rows={4} value={values.message} onChange={onChange} placeholder="How may we assist you?" className={`${fieldBase} resize-none`} />
            </Field>
            <GoldButton type="submit" disabled={loading} className="w-full">
              {loading ? "Sending..." : "Submit Message"}
            </GoldButton>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTIONS                                                           */
/* ------------------------------------------------------------------ */

function Hero() {
  const scrollToForm = () =>
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <section className="relative isolate overflow-hidden">
      {/* slow cinematic zoom */}
      <motion.div
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
        initial={{ scale: 1 }}
        animate={{ scale: 1.12 }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
      />
      {/* dark overlay + golden glow */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-black/85 via-black/60 to-black/80" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-black via-transparent to-black/50" />
      <div className="absolute left-1/4 top-1/3 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-[#d9a441]/15 blur-[120px]" />
      <GoldParticles />

      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-6 pb-20 pt-32 sm:pt-36 lg:grid-cols-2 lg:gap-10 lg:px-10">
        {/* left */}
        <div>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}
            className="text-[11px] uppercase tracking-[0.4em] text-[#d9b66b]"
          >
            We would love to hear from you
          </motion.p>
          <GoldLine className="mt-5 w-40" delay={0.4} />

          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 font-serif text-5xl leading-[1.05] text-[#f6f0e4] sm:text-6xl xl:text-7xl"
          >
            Let&rsquo;s Create Something
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 bg-gradient-to-r from-[#b8893b] via-[#f1dfb0] to-[#d9a441] bg-clip-text font-serif text-5xl italic leading-[1.05] text-transparent sm:text-6xl xl:text-7xl"
          >
            Beautiful Together.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.95 }}
            className="mt-8 max-w-lg text-base leading-relaxed text-[#f6f0e4]/75"
          >
            Whether you have a question about our fragrances, need assistance with an order, or simply wish to
            connect, our team is here for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.15 }}
            className="mt-10"
          >
            <GoldButton onClick={scrollToForm}>Get in Touch</GoldButton>
          </motion.div>
        </div>

        {/* right: form slides in */}
        <motion.div
          id="contact-form"
          initial={{ opacity: 0, x: 120 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="scroll-mt-28"
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}

function ContactInfo() {
  return (
    <section className="relative bg-black px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <GoldLine className="mb-16" />
        <div className="grid gap-8 md:grid-cols-3">
          {CONTACT_ITEMS.map(({ icon: Icon, title, text, detail }, i) => (
            <Reveal key={title} delay={i * 0.15}>
              <div className="group h-full border border-[#d9b66b]/20 bg-gradient-to-b from-[#d9b66b]/5 to-transparent p-9 text-center transition-all duration-500 hover:-translate-y-1 hover:border-[#d9b66b]/70 hover:shadow-[0_0_40px_rgba(217,182,107,0.18)]">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d9b66b]/40 text-[#d9b66b] transition-all duration-500 group-hover:scale-110 group-hover:border-[#f1dfb0] group-hover:text-[#f1dfb0] group-hover:shadow-[0_0_28px_rgba(241,223,176,0.45)]">
                  <Icon size={26} strokeWidth={1.2} />
                </span>
                <h3 className="mt-6 text-sm uppercase tracking-[0.35em] text-[#f6f0e4]">{title}</h3>
                <p className="mt-3 text-sm text-[#f6f0e4]/60">{text}</p>
                <p className="mt-5 font-serif text-lg text-[#e8cf94]">{detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="relative overflow-hidden bg-black px-6 py-28 text-center lg:px-10">
      <div className="absolute left-1/2 top-1/2 h-80 w-[40rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d9a441]/10 blur-[110px]" />
      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <GoldLine className="mx-auto mb-10 w-32 origin-center" />
          <h2 className="font-serif text-4xl text-[#f6f0e4] sm:text-5xl">Every Fragrance Has a Story.</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-[#f6f0e4]/70">
            Every connection begins with a conversation. We look forward to being part of your fragrance journey.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="mt-10">
            <GoldButton href="/collection">Explore Our Collection</GoldButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default function ContactPage() {
  return (
    <main className="bg-black text-[#f6f0e4]">
      <Hero />
      <ContactInfo />
      <Closing />
    </main>
  );
}