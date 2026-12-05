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
      className="relative isolate flex min-h-screen flex-col overflow-hidden bg-black"
    >
      {/* Video, anchored right on desktop and full-bleed on mobile */}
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

      {/* Overlays: dark on the left for the text, soft fades top and bottom */}
      <div className="absolute inset-0 -z-10 bg-black/55 lg:hidden" />
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-black via-black/85 via-35% to-transparent to-70% lg:block" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-black to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-64 bg-gradient-to-t from-black via-black/70 to-transparent" />

      {/* Text block */}
      <div
        ref={contentRef}
        className="flex flex-1 items-center px-6 pb-10 pt-32 md:px-[50px]"
      >
        <div className="max-w-[600px]">
          <p
            className="text-[14px] uppercase tracking-[0.18em]"
            style={{ color: GOLD_MUTED, ...fade(show, 100, 10) }}
          >
            The Soul of Aurelle
          </p>

          <h2
            id="craft-heading"
            className={`mt-6 text-[length:clamp(52px,min(10.5vh,12vw),108px)] italic leading-[0.98] ${SERIF}`}
          >
            <MaskLine text="The Art of" show={show} delay={250} color={GOLD} />
            <MaskLine text="Perfumery." show={show} delay={550} color={CREAM} />
          </h2>

          <p
            className={`mt-8 max-w-[440px] text-[17px] leading-[1.6] text-[#f1ead9]/90 ${SERIF}`}
            style={fade(show, 1000)}
          >
            {PARAGRAPH}
          </p>

          {/* Outlined button with a left-to-right fill on hover */}
          <div className="mt-9" style={fade(show, 1250)}>
            <Link
              href="/story"
              className="group relative inline-block overflow-hidden border border-[#f1ead9]/70 px-8 py-4 text-[13px] uppercase tracking-[0.2em] text-[#f4efe6] transition-colors duration-500 hover:border-[#f4efe6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8d28f]"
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

      {/* Notes row: hover, focus or tap a column to light it up in gold */}
      <ul
        className="relative grid gap-8 px-6 pb-12 md:grid-cols-[1fr_1.3fr_1fr] md:gap-0 md:px-[50px]"
        style={fade(show, 1500, 20)}
      >
        {NOTES.map((n, i) => {
          const on = active === i;
          const align =
            i === 0
              ? "md:pr-8 md:text-left"
              : i === 1
              ? "md:px-8 md:text-center"
              : "md:pl-8 md:text-right";

          return (
            <li
              key={n.no}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`relative cursor-default outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#e8d28f] ${align}`}
            >
              {/* vertical divider between columns */}
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 hidden h-full w-px bg-[#f1ead9]/30 md:block"
                />
              )}

              <p
                className={`text-[length:clamp(18px,1.9vw,26px)] uppercase tracking-[0.04em] transition-colors duration-500 ${SERIF} ${
                  on ? "text-[#c9b183]" : "text-[#efe6d2]"
                }`}
              >
                {n.no} — {n.title}
              </p>
              <p
                className={`mt-1.5 text-[15px] transition-colors duration-500 ${SERIF} ${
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