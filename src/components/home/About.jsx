"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Tokens – same as the Hero. If your Hero heading uses a specific    */
/*  font class, paste it into SERIF so the typography matches.         */
/* ------------------------------------------------------------------ */
const SERIF = "font-serif";
const GOLD_TEXT =
  "bg-gradient-to-b from-[#f3e0a2] via-[#c9a24d] to-[#8f6d2c] bg-clip-text text-transparent";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const GLOW =
  "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(201,165,78,0.26), transparent 70%), linear-gradient(180deg, #0c0a07, #040404)";

/* ------------------------------------------------------------------ */
/*  Content – names, notes and prices are placeholders, edit freely.   */
/*  `stagger` offsets each tile's reveal so they never appear in a     */
/*  strict left-to-right order. `compact` = short tiles (no tagline).  */
/* ------------------------------------------------------------------ */
const ITEMS = [
  {
    id: "nuit-dor",
    name: "Nuit d’Or",
    type: "Eau de Parfum · 100 ml",
    tagline: "A golden hour that never fades.",
    notes: { Top: "Saffron, Bergamot", Heart: "Oud, Damask Rose", Base: "Amber, Vanilla" },
    price: "$185",
    kind: "scene",
    src: "/images/scene-nuit-dor.png",
    pos: "50% 50%",
    eager: true,
    grid: "lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:row-span-2",
    stagger: 0,
  },
  {
    id: "liquid-gold",
    name: "Liquid Gold",
    type: "Eau de Parfum · 100 ml",
    tagline: "Poured, never spilled. Pure amber light.",
    notes: { Top: "Mandarin, Pink Pepper", Heart: "Iris, Golden Honey", Base: "Amber, Sandalwood" },
    price: "$195",
    kind: "scene",
    src: "/images/scene-liquid-gold.png",
    pos: "62% 50%",
    compact: true,
    grid: "lg:col-span-5 lg:col-start-5 lg:row-start-1",
    stagger: 2,
  },
  {
    id: "rose-eclat",
    name: "Rose Éclat",
    type: "Eau de Toilette · 100 ml",
    tagline: "Petals, gold and a hush of velvet.",
    notes: { Top: "Lychee, Bergamot", Heart: "Damask Rose, Peony", Base: "White Musk, Cedar" },
    price: "$155",
    kind: "scene",
    src: "/images/scene-eclate.png",
    pos: "50% 40%",
    grid: "lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:row-span-2",
    stagger: 1,
  },
  {
    id: "velvet-trio",
    name: "Velvet Trio",
    type: "Discovery Set · 3 sizes",
    tagline: "One scent, three ways to wear it.",
    notes: { Top: "Citrus, Cardamom", Heart: "Saffron, Jasmine", Base: "Amber, Tonka" },
    price: "$240",
    kind: "scene",
    src: "/images/scene-velvet-trio.png",
    pos: "50% 62%",
    compact: true,
    grid: "lg:col-span-5 lg:col-start-5 lg:row-start-2",
    stagger: 0,
  },
];

/* ------------------------------------------------------------------ */
/*  Hooks + text primitives                                            */
/* ------------------------------------------------------------------ */
function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }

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
  }, [threshold]);

  return [ref, inView];
}

/** Each word rises out of a mask. */
function MaskLine({ text, show, delay = 0, className = "" }) {
  return (
    <span className="block" aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="mr-[0.22em] inline-block -mb-[0.2em] overflow-hidden pb-[0.2em] pr-[0.1em] align-bottom"
        >
          <span
            className={`inline-block will-change-transform ${className}`}
            style={{
              transform: show ? "translateY(0)" : "translateY(115%)",
              opacity: show ? 1 : 0,
              transition: `transform 1300ms ${EASE}, opacity 900ms ease-out`,
              transitionDelay: `${delay + i * 130}ms`,
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  One tile                                                           */
/* ------------------------------------------------------------------ */
function Tile({ item }) {
  const [ref, show] = useInView(0.15);
  const delay = 100 + item.stagger * 160;
  const [active, setActive] = useState(false);

  // Touch screens have no hover: the first tap opens the tile (same effect as
  // hovering), the second tap follows the link.
  const onClick = (e) => {
    if (!active && window.matchMedia("(hover: none)").matches) {
      e.preventDefault();
      setActive(true);
    }
  };

  // Tap anywhere outside the tile to close it again
  useEffect(() => {
    if (!active) return;
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setActive(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [active, ref]);

  // Soft gold spotlight that follows the cursor
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    // Outer wrapper handles the scroll-in reveal (so its delay never slows the hover)
    <div
      ref={ref}
      className={`min-h-[460px] ${item.tall ? "max-lg:min-h-[560px]" : ""} lg:min-h-0 ${item.grid}`}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(56px)",
        transition: `opacity 1100ms ease-out ${delay}ms, transform 1400ms ${EASE} ${delay}ms`,
      }}
    >
      <Link
        href={`/collection#${item.id}`}
        onMouseMove={onMove}
        onClick={onClick}
        data-active={active ? "true" : "false"}
        aria-label={`${item.name}, ${item.type}, ${item.price}`}
        className="group relative block h-full w-full overflow-hidden border border-[#c9a54e]/20 outline-none transition-colors duration-500 hover:border-[#c9a54e]/60 focus-visible:border-[#e8d28f]"
      >
        {/* Backdrop for the cut-out bottles */}
        {item.kind === "bottle" && (
          <div className="absolute inset-0" style={{ background: GLOW }} />
        )}

        {/* Image */}
        {item.kind === "scene" ? (
          <Image
            src={item.src}
            alt={`${item.name} fragrance bottle`}
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            loading={item.eager ? "eager" : undefined}
            style={{ objectPosition: item.pos || "50% 50%" }}
            className="object-cover transition duration-[1400ms] ease-out group-hover:scale-[1.06] group-hover:brightness-[0.5] group-focus-visible:brightness-[0.5] group-data-[active=true]:scale-[1.06] group-data-[active=true]:brightness-[0.5]"
          />
        ) : (
          <div
            className={`absolute bottom-24 top-8 transition duration-[900ms] ease-out group-hover:-translate-y-4 group-hover:scale-[0.9] group-hover:brightness-[0.55] group-focus-visible:brightness-[0.55] group-data-[active=true]:-translate-y-4 group-data-[active=true]:scale-[0.9] group-data-[active=true]:brightness-[0.55] ${
              item.tall ? "inset-x-3" : "inset-x-8"
            }`}
          >
            <Image
              src={item.src}
              alt={`${item.name} fragrance bottle`}
              fill
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="object-contain [filter:drop-shadow(0_30px_40px_rgba(0,0,0,0.65))]"
            />
          </div>
        )}

        {/* Cursor spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(232,210,143,0.13), transparent 65%)",
          }}
        />

        {/* Legibility gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100 group-data-[active=true]:opacity-100" />

        {/* Text */}
        <div
          className={`absolute inset-x-0 bottom-0 ${
            item.compact ? "p-5" : "p-6 lg:p-7"
          }`}
        >
          <p className="text-[11px] uppercase tracking-[0.4em] text-[#d8bd78]">
            {item.type}
          </p>
          <h3
            className={`mt-2 pb-1 text-[length:clamp(28px,2.6vw,38px)] leading-[1.05] ${SERIF} ${GOLD_TEXT}`}
          >
            {item.name}
          </h3>

          {/* Revealed on hover, keyboard focus, or first tap on touch screens */}
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] group-data-[active=true]:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <div className="pt-4 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-hover:delay-150 group-focus-visible:opacity-100 group-data-[active=true]:opacity-100 group-data-[active=true]:delay-150">
                {!item.compact && (
                  <p className={`text-[17px] italic text-[#eadfc4]/90 ${SERIF}`}>
                    {item.tagline}
                  </p>
                )}

                <dl
                  className={`grid grid-cols-3 gap-3 border-t border-[#c9a54e]/25 ${
                    item.compact ? "mt-0 pt-3" : "mt-4 pt-4"
                  }`}
                >
                  {Object.entries(item.notes).map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-[10px] uppercase tracking-[0.3em] text-[#c9a54e]">
                        {label}
                      </dt>
                      <dd className="mt-1 text-[14px] leading-snug text-[#e8dcc0]">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div
                  className={`flex items-center justify-between ${
                    item.compact ? "mt-3" : "mt-5"
                  }`}
                >
                  <span className={`text-2xl text-[#f3e0a2] ${SERIF}`}>
                    {item.price}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e8d28f] to-[#b8923e] px-5 py-2 text-[14px] font-medium text-black">
                    Discover
                    <svg
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Touch hint: a + that turns into an x once the tile is open */}
        <span
          aria-hidden="true"
          className="absolute right-4 top-4 hidden h-9 w-9 items-center justify-center rounded-full border border-[#c9a54e]/50 bg-black/40 text-[#e8d28f] backdrop-blur-sm transition-transform duration-500 group-data-[active=true]:rotate-45 [@media(hover:none)]:flex"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </Link>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export default function Featured() {
  const [headRef, headShow] = useInView(0.4);

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-black px-6 pb-24 pt-32 md:px-[50px]"
    >
      <span id="featured" className="absolute top-0" aria-hidden="true" />

      {/* Quiet gold glow behind the grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[620px] w-[900px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(201,165,78,0.14), transparent)",
        }}
      />

      {/* Header */}
      <div
        ref={headRef}
        className="mb-12 flex flex-wrap items-end justify-between gap-8"
      >
        <div>
          <div className="flex items-center gap-5">
            <span
              className="h-px bg-[#c9a54e]"
              style={{
                width: headShow ? 48 : 0,
                transition: `width 1200ms ${EASE}`,
              }}
            />
            <span
              className="text-[13px] uppercase tracking-[0.5em] text-[#d8bd78]"
              style={{
                opacity: headShow ? 1 : 0,
                transform: headShow ? "translateX(0)" : "translateX(-12px)",
                transition: `opacity 900ms ease-out 300ms, transform 900ms ${EASE} 300ms`,
              }}
            >
              Featured
            </span>
          </div>

          <h2
            className={`mt-6 text-[length:clamp(40px,min(7.5vh,10vw),80px)] leading-[0.98] ${SERIF}`}
          >
            <MaskLine text="The Signature" show={headShow} delay={200} className={GOLD_TEXT} />
            <span className="block italic">
              <MaskLine text="Collection" show={headShow} delay={500} className={GOLD_TEXT} />
            </span>
          </h2>
        </div>

        <div
          className="max-w-sm"
          style={{
            opacity: headShow ? 1 : 0,
            transform: headShow ? "translateY(0)" : "translateY(16px)",
            transition: `opacity 1000ms ease-out 900ms, transform 1000ms ${EASE} 900ms`,
          }}
        >
          <p className={`text-[19px] leading-[1.55] text-[#eadfc4]/80 ${SERIF}`}>
            Seven fragrances, bottled by hand in small batches.
          </p>
          <Link
            href="/collection"
            className="group mt-4 inline-flex items-center gap-3 border-b border-[#c9a54e]/50 pb-1 text-[15px] text-[#e8d28f] transition-colors hover:border-[#e8d28f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8d28f]"
          >
            View Full Collection
            <svg
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Asymmetric bento grid: 3 + 3 tiles per band, never a plain row */}
      <div className="grid gap-4 lg:grid-cols-12 lg:auto-rows-[320px]">
        {ITEMS.map((item) => (
          <Tile key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}