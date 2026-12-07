"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Tokens                                                             */
/*  SERIF: paste the same class your Hero heading uses so they match.  */
/* ------------------------------------------------------------------ */
const SERIF = "font-serif";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const VIDEO_SRC = "/videos/perfumery-craft.mp4";
// Which part of the video stays in view when cropped (x% y%).
const VIDEO_POSITION = "72% 50%";

const GOLD = "#cdb48a"; // "The Art of"
const GOLD_MUTED = "#b99a5e"; // small eyebrow text
const CREAM = "#f7f3ea"; // "Perfumery."

const PARAGRAPH =
  "Every drop tells a story. Every note creates an emotion. Discover the artistry behind fragrances crafted to leave a timeless impression.";

const NOTES = [
  { no: "01", title: "Top Notes", sub: "The First Impression" },
  { no: "02", title: "Heart Notes", sub: "The True Character" },
  { no: "03", title: "Base Notes", sub: "The Lasting Memory" },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function useInView(threshold = 0.25, reduced = false) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (reduced) {
      setInView(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, reduced]);

  return [ref, inView];
}

/** Each word rises out of a mask. */
function MaskLine({ text, show, delay = 0, color }) {
  return (
    <span className="block" aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="mr-[0.22em] -mb-[0.2em] inline-block overflow-hidden pb-[0.2em] pr-[0.1em] align-bottom"
        >
          <span
            className="inline-block will-change-transform"
            style={{
              color,
              transform: show ? "translateY(0)" : "translateY(115%)",
              transition: `transform 1400ms ${EASE}`,
              transitionDelay: `${delay + i * 120}ms`,
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

function fade(show, delay = 0, distance = 14) {
  return {
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : `translateY(${distance}px)`,
    transition: `opacity 1000ms ease-out ${delay}ms, transform 1000ms ${EASE} ${delay}ms`,
  };
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export default function Craft() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [contentRef, show] = useInView(0.25, reduced);
  const [active, setActive] = useState(0);

  // Play the video only while the section is on screen.
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    if (reduced) {
      video.pause();
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.1 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, [reduced]);

    return (
    <section
      id="craft"
      ref={sectionRef}
      aria-labelledby="craft-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black"
    >
      {/* Video: full-bleed on mobile/tablet, anchored right on desktop */}
      <div
        className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[70%]"
        style={{
          opacity: show ? 1 : 0,
          transform: show ? "scale(1)" : "scale(1.06)",
          transition: reduced
            ? "none"
            : `opacity 2000ms ease-out, transform 3200ms ${EASE}`,
        }}
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          style={{ objectPosition: VIDEO_POSITION }}
          src={VIDEO_SRC}
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/55 to-black/70 lg:hidden" />
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-black via-black/85 via-35% to-transparent to-70% lg:block" />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-black to-transparent md:h-40" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-black via-black/70 to-transparent md:h-64" />

      {/* Text block */}
      <div
        ref={contentRef}
        className="flex flex-1 items-center px-5 pb-8 pt-28 sm:px-8 md:px-[50px] md:pb-10 md:pt-32"
      >
        <div className="w-full max-w-[600px]">
          <p
            className="text-[12px] uppercase tracking-[0.16em] md:text-[14px] md:tracking-[0.18em]"
            style={{ color: GOLD_MUTED, ...fade(show, 100, 10) }}
          >
            The Soul of Aurelle
          </p>

          <h2
            id="craft-heading"
            className={`mt-5 text-[length:clamp(44px,min(10.5vh,12vw),108px)] italic leading-[0.98] md:mt-6 ${SERIF}`}
          >
            <MaskLine text="The Art of" show={show} delay={250} color={GOLD} />
            <MaskLine text="Perfumery." show={show} delay={550} color={CREAM} />
          </h2>

          <p
            className={`mt-6 max-w-[440px] text-[16px] leading-[1.6] text-[#f1ead9]/90 md:mt-8 md:text-[17px] ${SERIF}`}
            style={fade(show, 1000)}
          >
            {PARAGRAPH}
          </p>

          {/* Full-width button on phones, auto width from sm up */}
          <div className="mt-8 md:mt-9" style={fade(show, 1250)}>
            <Link
              href="/story"
              className="group relative block w-full overflow-hidden border border-[#f1ead9]/70 px-8 py-4 text-center text-[12px] uppercase tracking-[0.2em] text-[#f4efe6] transition-colors duration-500 hover:border-[#f4efe6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8d28f] sm:inline-block sm:w-auto md:text-[13px]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-[#f4efe6] transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
              <span className="relative transition-colors duration-500 group-hover:text-black group-focus-visible:text-black">
                Discover Our Craft
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Notes: stacked with a left rule on mobile, 3 columns from md up */}
      <ul
        className="relative grid gap-5 px-5 pb-10 sm:px-8 md:grid-cols-[1fr_1.3fr_1fr] md:gap-0 md:px-[50px] md:pb-12"
        style={fade(show, 1500, 20)}
      >
        {NOTES.map((n, i) => {
          const on = active === i;
          const align =
            i === 0
              ? "md:pl-0 md:pr-8 md:text-left"
              : i === 1
              ? "md:px-8 md:text-center"
              : "md:pl-8 md:pr-0 md:text-right";

          return (
            <li
              key={n.no}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`relative cursor-default border-l-2 pl-4 outline-none transition-colors duration-500 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#e8d28f] md:border-l-0 ${
                on ? "border-[#c9b183]" : "border-[#f1ead9]/20"
              } ${align}`}
            >
              {/* vertical divider between columns (desktop only) */}
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 hidden h-full w-px bg-[#f1ead9]/30 md:block"
                />
              )}

              <p
                className={`text-[length:clamp(16px,1.9vw,26px)] uppercase tracking-[0.04em] transition-colors duration-500 ${SERIF} ${
                  on ? "text-[#c9b183]" : "text-[#efe6d2]"
                }`}
              >
                {n.no} — {n.title}
              </p>
              <p
                className={`mt-1 text-[14px] transition-colors duration-500 md:mt-1.5 md:text-[15px] ${SERIF} ${
                  on ? "text-[#cdb48a]" : "text-[#bfb391]"
                }`}
              >
                {n.sub}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}