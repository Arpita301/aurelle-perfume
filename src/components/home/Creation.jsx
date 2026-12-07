"use client";

import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Tokens                                                             */
/*  SERIF: paste the same class your Hero heading uses so they match.  */
/* ------------------------------------------------------------------ */
const SERIF = "font-serif";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

// Video lives at: public/videos/creation.mp4
const VIDEO_SRC = "/videos/perfume-test.mp4";
// Which part of the video stays in view when cropped (x% y%).
const VIDEO_POSITION = "50% 50%";

// These really are a sequence, so the numbers carry meaning.
const STEPS = [
  { no: "01", title: "Sourcing", sub: "Rare ingredients, chosen by hand" },
  { no: "02", title: "Blending", sub: "Accords built drop by drop" },
  { no: "03", title: "Maturing", sub: "Weeks of rest to settle" },
  { no: "04", title: "Testing", sub: "Worn and judged on skin" },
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
export default function Creation() {
  const reduced = usePrefersReducedMotion();
  const videoRef = useRef(null);
  const [sectionRef, show] = useInView(0.25, reduced);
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
  }, [reduced, sectionRef]);

  return (
    <section
      id="creation"
      ref={sectionRef}
      aria-labelledby="creation-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black pt-16 md:justify-end md:pt-0"
    >
      <h2 id="creation-heading" className="sr-only">
        The Art of Creating a Fragrance
      </h2>

      {/* Video: in-flow 16:9 on mobile, full-bleed background from md up */}
      <div
        className="relative -z-20 aspect-video w-full md:absolute md:inset-0 md:aspect-auto"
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
          preload="auto"
          aria-hidden="true"
        />
        {/* Mobile only: blend the video's bottom edge into the black below */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent md:hidden" />
      </div>

      {/* Desktop overlays */}
      <div className="absolute inset-0 -z-10 hidden bg-black/25 md:block" />
      <div className="absolute inset-x-0 top-0 -z-10 hidden h-40 bg-gradient-to-b from-black to-transparent md:block" />
      <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-72 bg-gradient-to-t from-black via-black/80 to-transparent md:block" />

      <ul
        className="relative grid gap-5 px-5 pb-10 pt-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-6 sm:px-8 md:px-[50px] md:pb-12 md:pt-32 lg:grid-cols-4 lg:gap-0"
        style={fade(show, 600, 20)}
      >
        {STEPS.map((s, i) => {
          const on = active === i;

          return (
            <li
              key={s.no}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`relative cursor-default border-l-2 pl-4 outline-none transition-colors duration-500 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#e8d28f] lg:border-l-0 ${
                on ? "border-[#c9b183]" : "border-[#f1ead9]/20"
              } ${i === 0 ? "lg:pl-0 lg:pr-8" : "lg:px-8"}`}
            >
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 hidden h-full w-px bg-[#f1ead9]/30 lg:block"
                />
              )}
              <p
                className={`text-[length:clamp(16px,1.7vw,24px)] uppercase tracking-[0.04em] transition-colors duration-500 ${SERIF} ${
                  on ? "text-[#c9b183]" : "text-[#efe6d2]"
                }`}
              >
                {s.no} — {s.title}
              </p>
              <p
                className={`mt-1 text-[14px] transition-colors duration-500 md:mt-1.5 md:text-[15px] ${SERIF} ${
                  on ? "text-[#cdb48a]" : "text-[#bfb391]"
                }`}
              >
                {s.sub}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}