"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

/* Two avatars only — put them in /public/images/avatars/ */
const AVATAR_F = "/images/Female-avatar.png";
const AVATAR_M = "/images/Female-avatar.png";

const TESTIMONIALS = [
  { name: "Priya Sharma", city: "New Delhi", avatar: AVATAR_F, rating: 5,
    quote: "Aurelle is pure luxury! The fragrance is long-lasting and absolutely enchanting." },
  { name: "Rahul Mehta", city: "Mumbai", avatar: AVATAR_M, rating: 5,
    quote: "The scent is simply divine. Aurelle makes me feel confident all day long." },
  { name: "Sneha Kapoor", city: "Bangalore", avatar: AVATAR_F, rating: 5,
    quote: "Elegant, timeless and irresistible. Aurelle is truly a masterpiece!" },
  { name: "Arjun Malhotra", city: "Jaipur", avatar: AVATAR_M, rating: 5,
    quote: "Warm vanilla, a hint of amber. I get compliments every single time I wear it." },
  { name: "Ananya Roy", city: "Kolkata", avatar: AVATAR_F, rating: 5,
    quote: "From the first spray to the dry-down, it lingers beautifully. Worth every rupee." },
];

/* Deterministic dust (no Math.random → no hydration mismatch) */
const DUST = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 47 + 11) % 100,
  bottom: (i * 29) % 45,
  size: 3 + ((i * 7) % 6),
  delay: -((i * 1.7) % 12),
  dur: 9 + ((i * 3) % 8),
  dx: ((i % 2 ? 1 : -1) * (20 + ((i * 13) % 50))),
}));

/* Animations — scoped by the t- prefix, kept in this file */
const CSS = `
@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

@keyframes t-kenburns {
  from { transform: scale(1.05) translate3d(0, 0, 0); }
  to   { transform: scale(1.18) translate3d(-1.5%, -1%, 0); }
}
@keyframes t-drift {
  0%   { transform: translate3d(0, 0, 0); opacity: 0; }
  15%  { opacity: 0.9; }
  100% { transform: translate3d(var(--dx), -160px, 0); opacity: 0; }
}
@keyframes t-shimmer { to { background-position: 200% center; } }
@keyframes t-spin    { to { --angle: 360deg; } }
@keyframes t-sweep {
  from { transform: translateX(-130%) skewX(-20deg); }
  to   { transform: translateX(330%) skewX(-20deg); }
}
@keyframes t-twinkle {
  0%, 100% { transform: scale(1);    filter: brightness(1); }
  50%      { transform: scale(1.35); filter: brightness(1.7); }
}
@keyframes t-pulse {
  0%   { box-shadow: 0 0 0 0 rgba(201, 162, 75, 0.55); }
  100% { box-shadow: 0 0 0 16px rgba(201, 162, 75, 0); }
}
@keyframes t-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes t-draw     { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes t-rise {
  from { opacity: 0; transform: translateY(26px); filter: blur(6px); }
  to   { opacity: 1; transform: none;             filter: none; }
}

/* Background */
.t-bg { animation: t-kenburns 28s ease-in-out infinite alternate; will-change: transform; }

/* Gold dust */
.t-dust {
  position: absolute;
  border-radius: 9999px;
  background: radial-gradient(circle, #f6e3a1 0%, rgba(201, 162, 75, 0) 70%);
  opacity: 0;
  animation: t-drift var(--dur) linear var(--delay) infinite;
}

/* Heading — one orchestrated entrance, plays when the section scrolls into view */
.t-reveal { opacity: 0; }
[data-inview="true"] .t-reveal { animation: t-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0s) both; }
.t-line { transform: scaleX(0); transform-origin: center; }
[data-inview="true"] .t-line { animation: t-draw 1.1s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0s) forwards; }

.t-shimmer {
  background: linear-gradient(100deg, #8a6a22 0%, #c9a24b 25%, #fff3c4 50%, #c9a24b 75%, #8a6a22 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: t-shimmer 6s linear infinite;
}

/* 3D carousel */
.t-stage { perspective: 1400px; }
.t-card {
  --step: 74vw;
  position: absolute;
  left: 50%;
  top: 50%;
  width: min(360px, 80vw);
  transform:
    translate(-50%, -50%)
    translateX(calc(var(--o) * var(--step)))
    scale(calc(1 - var(--abs) * 0.16))
    rotateY(calc(var(--o) * -16deg));
  opacity: calc(1 - var(--abs) * 0.5);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease;
  will-change: transform, opacity;
}
@media (min-width: 768px) { .t-card { --step: 340px; } }
.t-card[data-hidden="true"] { opacity: 0; pointer-events: none; }

/* Active card: rotating gold edge + light sweep */
.t-edge {
  background: conic-gradient(from var(--angle), rgba(201, 162, 75, 0.15) 0 55%, #f6e3a1 75%, rgba(201, 162, 75, 0.15) 95%);
  animation: t-spin 5s linear infinite;
}
.t-sweep::after {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 28%;
  background: linear-gradient(90deg, transparent, rgba(246, 227, 161, 0.16), transparent);
  animation: t-sweep 4.5s ease-in-out 0.6s infinite;
  pointer-events: none;
}
.t-ring  { animation: t-pulse 2.4s ease-out infinite; }
.t-star-on { animation: t-twinkle 2.6s ease-in-out infinite; }

/* Autoplay progress bar */
.t-progress { transform-origin: left; animation: t-progress 5.5s linear forwards; }
.t-paused .t-progress { animation-play-state: paused; }

@media (prefers-reduced-motion: reduce) {
  .t-bg, .t-dust, .t-shimmer, .t-edge, .t-sweep::after, .t-ring, .t-star-on, .t-progress { animation: none !important; }
  .t-reveal { opacity: 1; animation: none !important; }
  .t-line { transform: none; animation: none !important; }
  .t-card { transition: none; }
}
`;

function Stars({ count, animate }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          aria-hidden="true"
          style={animate ? { animationDelay: `${i * 0.18}s` } : undefined}
          className={`h-4 w-4 ${i < count ? "fill-gold" : "fill-line"} ${animate ? "t-star-on" : ""}`}
        >
          <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7L12 17.6 5.8 21.2l1.6-7L2 9.5l7.1-.6L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function Card({ item, active }) {
  return (
    <div
      className={`relative rounded-2xl p-[1.5px] ${
        active ? "t-edge shadow-[0_0_60px_rgba(201,162,75,0.35)]" : "bg-gold/25"
      }`}
    >
      <article className="t-sweep relative flex min-h-[250px] flex-col justify-between gap-6 overflow-hidden rounded-[15px] bg-bg/80 p-6 backdrop-blur-md md:p-7">
        {/* big ghost quote mark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-1 -top-6 font-display text-[9rem] leading-none text-gold/10"
        >
          ”
        </span>

        <header className="relative flex items-center gap-4">
          <div
            className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-gold-soft ${
              active ? "t-ring" : ""
            }`}
          >
            <Image
              src={item.avatar}
              alt={`Portrait of ${item.name}`}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-xl text-gold-soft">{item.name}</h3>
            <p className="flex items-center gap-1 text-xs text-muted">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-gold" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
              </svg>
              {item.city}
            </p>
            <Stars count={item.rating} animate={active} />
          </div>
        </header>

        <blockquote className="relative font-display text-xl italic leading-relaxed text-ivory">
          {item.quote}
        </blockquote>
      </article>
    </div>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(1);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);
  const touchX = useRef(null);
  const total = TESTIMONIALS.length;

  const go = useCallback((dir) => setIndex((i) => (i + dir + total) % total), [total]);

  /* Trigger the entrance once, when the section scrolls into view */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const offsetOf = (i) => {
    let d = (i - index + total) % total;
    if (d > total / 2) d -= total;
    return d;
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      data-inview={inView}
      aria-labelledby="testimonials-title"
      className="relative isolate overflow-hidden bg-bg py-24 md:py-32"
    >
      <style>{CSS}</style>

      {/* Slow-drifting background */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src="/images/Luxury-perfume-advertisement.png"
          alt=""
          fill
          sizes="100vw"
          className="t-bg object-cover object-top"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bg via-bg/50 to-bg" />
      <div className="absolute inset-0 -z-10 bg-bg/35" />

      {/* Floating gold dust */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {DUST.map((d, i) => (
          <span
            key={i}
            className="t-dust"
            style={{
              left: `${d.left}%`,
              bottom: `${d.bottom}%`,
              width: d.size,
              height: d.size,
              "--dur": `${d.dur}s`,
              "--delay": `${d.delay}s`,
              "--dx": `${d.dx}px`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-6">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <div className="flex w-full items-center justify-center gap-4">
            <span className="t-line h-px w-12 bg-gold/70 md:w-24" style={{ "--d": "0s" }} />
            <p
              className="t-reveal font-body text-xs tracking-[0.35em] text-gold"
              style={{ "--d": "0.15s" }}
            >
              WHAT OUR CUSTOMERS SAY
            </p>
            <span className="t-line h-px w-12 bg-gold/70 md:w-24" style={{ "--d": "0s" }} />
          </div>

          <h2
            id="testimonials-title"
            className="t-reveal mt-6 font-display text-5xl font-medium md:text-7xl"
            style={{ "--d": "0.35s" }}
          >
            <span className="t-shimmer">Testimonials</span>
          </h2>
          <p
            className="t-reveal mt-2 font-script text-3xl text-gold-soft md:text-5xl"
            style={{ "--d": "0.6s" }}
          >
            Real Stories. Lasting Impressions.
          </p>
          <span
            className="t-line mt-6 h-px w-44 bg-gradient-to-r from-transparent via-gold to-transparent"
            style={{ "--d": "0.9s" }}
          />
        </div>

        {/* 3D carousel */}
        <div
          className={`t-reveal relative mt-14 md:mt-16 ${paused ? "t-paused" : ""}`}
          style={{ "--d": "0.9s" }}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onPointerDown={(e) => (touchX.current = e.clientX)}
          onPointerUp={(e) => {
            if (touchX.current == null) return;
            const dx = e.clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="t-stage relative h-[340px] touch-pan-y select-none md:h-[330px]">
            {TESTIMONIALS.map((item, i) => {
              const o = offsetOf(i);
              const abs = Math.abs(o);
              return (
                <div
                  key={item.name}
                  className="t-card"
                  data-hidden={abs > 1}
                  style={{ "--o": o, "--abs": Math.min(abs, 2), zIndex: 10 - abs }}
                  onClick={() => abs === 1 && setIndex(i)}
                  aria-hidden={abs !== 0}
                >
                  <Card item={item} active={o === 0} />
                </div>
              );
            })}
          </div>

          {/* Arrows */}
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => go(dir)}
              aria-label={dir < 0 ? "Previous testimonial" : "Next testimonial"}
              className={`absolute top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-bg/70 text-gold backdrop-blur transition duration-300 hover:scale-110 hover:bg-gold hover:text-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft ${
                dir < 0 ? "left-0 md:left-4" : "right-0 md:right-4"
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2" aria-hidden="true">
                <path d={dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
              </svg>
            </button>
          ))}

          {/* Dots + autoplay progress */}
          <div className="mt-10 flex flex-col items-center gap-4">
            <div className="flex gap-3">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial from ${t.name}`}
                  aria-current={i === index}
                  className={`h-2.5 rounded-full transition-all duration-500 ${
                    i === index ? "w-8 bg-gold" : "w-2.5 bg-muted/60 hover:bg-gold-soft"
                  }`}
                />
              ))}
            </div>
            <div className="h-px w-40 overflow-hidden bg-line">
              {inView && (
                <div
                  key={index}
                  className="t-progress h-full w-full bg-gold-soft"
                  onAnimationEnd={() => go(1)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}