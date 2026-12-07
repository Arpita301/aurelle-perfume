"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";

const EXPLORE = [
  { label: "Fragrances", href: "/fragrances" },
  { label: "Collections", href: "/collections" },
  { label: "Our Story", href: "/story" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

const LEGAL = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const SOCIALS = [
  {
    name: "Instagram",
    href: "#",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" className="fill-none stroke-current" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="4" className="fill-none stroke-current" strokeWidth="1.6" />
        <circle cx="17.5" cy="6.5" r="1.1" className="fill-current" />
      </>
    ),
  },
  {
    name: "Facebook",
    href: "#",
    icon: (
      <path
        className="fill-current"
        d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"
      />
    ),
  },
  {
    name: "YouTube",
    href: "#",
    icon: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="4" className="fill-none stroke-current" strokeWidth="1.6" />
        <path d="M10 9l5 3-5 3z" className="fill-current" />
      </>
    ),
  },
  {
    name: "Pinterest",
    href: "#",
    icon: (
      <path
        className="fill-current"
        d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"
      />
    ),
  },
];

/* Animations — scoped by the f- prefix, kept in this file */
const CSS = `
@keyframes f-draw { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes f-rise {
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: none; }
}

.f-line { transform: scaleX(0); transform-origin: center; }
[data-inview="true"] .f-line { animation: f-draw 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards; }

.f-rise { opacity: 0; }
[data-inview="true"] .f-rise { animation: f-rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards; }

/* Links: gold underline draws on hover / focus */
.f-link { position: relative; display: inline-block; }
.f-link::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: -4px;
  height: 1px;
  background: linear-gradient(90deg, #c9a24b, #f6e3a1);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.f-link:hover::after, .f-link:focus-visible::after { transform: scaleX(1); }

.f-social { transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s, color 0.3s; }
.f-social:hover, .f-social:focus-visible { transform: translateY(-4px); }

@media (prefers-reduced-motion: reduce) {
  .f-line { transform: none; animation: none !important; }
  .f-rise { opacity: 1; animation: none !important; }
  .f-link::after, .f-social { transition: none; }
}
`;

export default function Footer() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | error | success

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!ok) return setStatus("error");
    /* TODO: send `email` to your newsletter API / server action here */
    setStatus("success");
    setEmail("");
  };

  return (
    <footer
      ref={ref}
      data-inview={inView}
      className="relative isolate overflow-hidden bg-bg"
    >
      <style>{CSS}</style>

      {/* Background image */}
      <Image
        src="/images/Footer-img.png"
        alt=""
        fill
        sizes="100vw"
        quality={80}
        className="-z-20 object-cover object-center"
        aria-hidden="true"
      />

      {/* Overlays: blend into the page above + keep the centre readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-bg via-bg/10 to-bg/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.6),transparent_65%)]"
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* Content */}
      <div className="mx-auto max-w-3xl px-6 pb-14 pt-24 text-center">
        {/* Brand */}
        <div className="f-rise">
          <Link href="/" className="text-gold-gradient font-display text-5xl tracking-[0.35em]">
            AURELLE
          </Link>
          <p className="mt-4 font-display text-lg italic text-ivory/85">
            Essence of Timeless Elegance
          </p>
        </div>

        {/* Newsletter */}
        <div className="f-rise mt-12" style={{ animationDelay: "0.15s" }}>
          <div className="flex items-center justify-center gap-4 text-left">
            <Mail size={34} strokeWidth={1.2} className="shrink-0 text-gold" aria-hidden="true" />
            <div>
              <p className="font-display text-2xl text-gold-soft">Join Our Fragrance Journey</p>
              <p className="font-body text-sm text-ivory/70">
                Get exclusive offers and luxury updates.
              </p>
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate className="mx-auto mt-6 max-w-lg">
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <div className="flex items-center rounded-full border border-gold/60 bg-black/50 p-1 backdrop-blur-sm transition-colors focus-within:border-gold-soft">
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Your email address"
                autoComplete="email"
                aria-invalid={status === "error"}
                aria-describedby="footer-email-msg"
                className="w-full bg-transparent px-5 font-body text-sm text-ivory placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-gradient-to-r from-gold-soft to-gold px-7 py-3 font-body text-xs font-medium tracking-[0.2em] text-black transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft"
              >
                SUBSCRIBE
              </button>
            </div>
            <p
              id="footer-email-msg"
              role="status"
              aria-live="polite"
              className={`mt-3 min-h-5 font-body text-sm ${
                status === "success" ? "text-gold-soft" : "text-[#d98a8a]"
              }`}
            >
              {status === "error" && "Enter a valid email address, like name@example.com."}
              {status === "success" && "You're on the list. Welcome to Aurelle."}
            </p>
          </form>
        </div>

        {/* Socials */}
        <ul className="f-rise mt-8 flex justify-center gap-3" style={{ animationDelay: "0.3s" }}>
          {SOCIALS.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                aria-label={s.name}
                className="f-social flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-black/30 text-gold backdrop-blur-sm hover:bg-gold hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
                  {s.icon}
                </svg>
              </a>
            </li>
          ))}
        </ul>

        {/* Explore */}
        <nav aria-label="Footer" className="f-rise mt-10" style={{ animationDelay: "0.45s" }}>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-body text-sm text-ivory/80">
            {EXPLORE.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="f-link transition-colors hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="f-line h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      {/* Bottom bar */}
      <div className="relative bg-black/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 font-body text-xs text-muted md:flex-row">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {LEGAL.map((l, i) => (
              <li key={l.label} className="flex items-center gap-5">
                <Link href={l.href} className="f-link transition-colors hover:text-gold-soft">
                  {l.label}
                </Link>
                {i < LEGAL.length - 1 && <span className="text-line">|</span>}
              </li>
            ))}
          </ul>
          <p>
  © {new Date().getFullYear()} AURELLE. Crafted with Elegance by{" "}
  <span className="text-gold font-medium">Arpita Dey</span>.
</p>
        </div>
      </div>
    </footer>
  );
}