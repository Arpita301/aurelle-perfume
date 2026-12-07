"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Mail, Phone, ChevronDown, Check, Star } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  CONFIG  (Navbar + Footer come from the root layout, not here)      */
/* ------------------------------------------------------------------ */

const BG_IMAGE = "/images/scene-liquid-gold.png";

const SUBJECTS = [
  "Website Design Feedback",
  "UI/UX Experience",
  "3D Animation Feedback",
  "Website Performance",
  "Suggestions for Improvement",
  "Bug Report",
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
/*  FORM PIECES                                                        */
/* ------------------------------------------------------------------ */

const INITIAL = { name: "", email: "", phone: "", subject: "", rating: 0, message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email address.";
  if (v.phone && !/^[+\d][\d\s\-()]{6,17}$/.test(v.phone)) e.phone = "Please enter a valid phone number.";
  if (!v.subject) e.subject = "Please choose a subject.";
  if (v.message.trim().length < 10) e.message = "Your message should be at least 10 characters.";
  if (!Number.isInteger(v.rating) || v.rating < 0 || v.rating > 5) e.rating = "Please select a valid rating.";
  return e;
}

const fieldBase =
  "w-full border border-[#d9b66b]/30 bg-black/30 px-4 py-3 text-sm text-[#f6f0e4] placeholder:text-[#f6f0e4]/40 outline-none transition-all duration-300 focus:border-[#e8cf94] focus:bg-black/50 focus:shadow-[0_0_18px_rgba(217,182,107,0.35)]";

// `as="div"` is used for the dropdown, because buttons inside a <label> cause double-click issues
function Field({ label, error, children, as: Tag = "label" }) {
  return (
    <Tag className="block">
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
    </Tag>
  );
}

/* Custom dropdown: chevron, animated list, selected check, click-outside + Esc to close */
function SubjectSelect({ value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const pick = (s) => {
    onChange({ target: { name: "subject", value: s } });
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`${fieldBase} flex items-center justify-between text-left ${
          open ? "border-[#e8cf94] bg-black/50 shadow-[0_0_18px_rgba(217,182,107,0.35)]" : ""
        }`}
      >
        <span className={value ? "text-[#f6f0e4]" : "text-[#f6f0e4]/40"}>
          {value || "Select a subject"}
        </span>
        <ChevronDown
          size={18}
          className={`text-[#d9b66b] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 top-full z-30 mt-1 max-h-60 overflow-auto border border-[#d9b66b]/40 bg-black/95 shadow-[0_10px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            {options.map((s) => {
              const selected = s === value;
              return (
                <li key={s} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => pick(s)}
                    className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors ${
                      selected
                        ? "bg-[#d9b66b]/15 text-[#f1dfb0]"
                        : "text-[#f6f0e4]/80 hover:bg-[#d9b66b]/10 hover:text-[#f1dfb0]"
                    }`}
                  >
                    {s}
                    {selected && <Check size={16} className="text-[#d9b66b]" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  CONTACT FORM                                                       */
/* ------------------------------------------------------------------ */

function StarRating({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  const labels = ["Select your rating", "Poor", "Fair", "Good", "Very Good", "Excellent"];
  const activeRating = hovered || value;

  return (
    <div className="border border-[#d9b66b]/30 bg-black/30 px-4 py-4" onMouseLeave={() => setHovered(0)}>
      <div role="group" aria-label="Rate your website experience" className="flex items-center justify-center gap-3 sm:gap-5">
        {[1, 2, 3, 4, 5].map((star) => (
          <motion.button
            key={star}
            type="button"
            aria-label={`Rate ${star} out of 5 stars`}
            aria-pressed={value === star}
            onMouseEnter={() => setHovered(star)}
            onFocus={() => setHovered(star)}
            onBlur={() => setHovered(0)}
            onClick={() => onChange({ target: { name: "rating", value: star } })}
            whileHover={{ scale: 1.2, y: -3 }}
            whileTap={{ scale: 0.85 }}
            className="cursor-pointer rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#d9b66b]"
          >
            <Star size={30} strokeWidth={1.3} className={`transition-all duration-300 ${star <= activeRating ? "fill-[#d9b66b] text-[#e8cf94] drop-shadow-[0_0_8px_rgba(217,182,107,0.6)]" : "fill-transparent text-[#d9b66b]/50"}`} />
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={activeRating} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.2 }} aria-live="polite" className="mt-3 text-center text-xs tracking-wider text-[#e8cf94]">
          {labels[activeRating]}{activeRating > 0 && ` · ${activeRating}/5`}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function ContactForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setSubmitError("");
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) throw new Error("Missing Web3Forms access key.");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `AURELLE Feedback - ${values.subject}`,
          from_name: "AURELLE Website",
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim() || "Not provided",
          feedback_type: values.subject,
          rating: values.rating ? `${values.rating}/5` : "Not rated",
          message: values.message.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Submission failed.");
      }
      setSent(true);
    } catch (error) {
      console.error("Web3Forms submission failed:", error);
      setSubmitError("Unable to send your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setValues(INITIAL);
    setErrors({});
    setSent(false);
    setSubmitError("");
  };

  return (
    <div className="relative border border-[#d9b66b]/40 bg-black/40 p-6 shadow-[0_0_60px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-9">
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
              Thank you, {values.name.split(" ")[0]}. Your feedback has been successfully submitted. We appreciate your time.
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

            <Field label="Subject" error={errors.subject} as="div">
              <SubjectSelect value={values.subject} onChange={onChange} options={SUBJECTS} />
            </Field>

            <Field label="Rate Your Website Experience (Optional)" error={errors.rating} as="div">
              <StarRating value={values.rating} onChange={onChange} />
            </Field>

            <Field label="Your Message" error={errors.message}>
              <textarea name="message" rows={4} value={values.message} onChange={onChange} placeholder="Share your feedback or tell us how we may assist you..." className={`${fieldBase} resize-none`} />
            </Field>

            {submitError && (
              <p role="alert" className="text-sm text-[#f0a46b]">{submitError}</p>
            )}
            <p className="text-xs text-[#f6f0e4]/60">Your details will be used to review your feedback and respond to your message.</p>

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
    // NOTE: no overflow-hidden here; it would clip the dropdown list. The background layer clips itself.
    <section className="relative isolate">
      <div className="absolute inset-0 -z-30 overflow-hidden">
        {/* slow cinematic zoom */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${BG_IMAGE})` }}
          initial={{ scale: 1 }}
          animate={{ scale: 1.12 }}
          transition={{ duration: 28, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        />
      </div>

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
            <GoldButton href="/collections">Explore Our Collection</GoldButton>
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
    <main className="overflow-x-hidden bg-black text-[#f6f0e4]">
      <Hero />
      <ContactInfo />
      <Closing />
    </main>
  );
}