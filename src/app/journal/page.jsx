"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
// import Footer from "@/components/layout/Footer";

/* ---------------------------------- DATA --------------------------------- */

const categories = [
  "All Articles",
  "Fragrance Tips",
  "Lifestyle",
  "Beauty",
  "Behind the Brand",
];

const articles = [
  {
    slug: "the-art-of-layering-fragrances",
    title: "The Art of Layering Fragrances",
    excerpt:
      "Discover how to layer scents for a longer-lasting and more personalized fragrance...",
    date: "Dec 05, 2025",
    category: "Fragrance Tips",
    image: "/images/story-cta.png",
  },
  {
    slug: "fragrance-and-your-mood",
    title: "Fragrance & Your Mood",
    excerpt: "Learn how different notes can influence your mood and energy...",
    date: "Nov 28, 2025",
    category: "Lifestyle",
    image: "/images/Luxury-perfume-advertisement.png",
  },
  {
    slug: "the-perfect-fragrance-gift",
    title: "The Perfect Fragrance Gift",
    excerpt: "Find the ideal scent for every occasion and every loved one...",
    date: "Nov 20, 2025",
    category: "Beauty",
    image: "/images/Limited-collection.png",
  },
  {
    slug: "a-journey-of-elegance",
    title: "A Journey of Elegance",
    excerpt: "Explore the timeless elegance that defines AURELLE...",
    date: "Nov 15, 2025",
    category: "Behind the Brand",
    image: "/images/gift-collection.png",
  },
];

/* ------------------------------ SCROLL REVEAL ----------------------------- */

function Reveal({ children, delay = 0, from = "up", className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hidden = {
    up: "translate-y-10",
    left: "-translate-x-10",
    right: "translate-x-10",
    none: "",
  }[from];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        shown ? "translate-x-0 translate-y-0 opacity-100" : `opacity-0 ${hidden}`
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------------------------------- PAGE --------------------------------- */

export default function JournalPage() {
  const [active, setActive] = useState("All Articles");

  const list =
    active === "All Articles"
      ? articles
      : articles.filter((a) => a.category === active);

  return (
    <>
      <Navbar />

      <main className="overflow-x-hidden">
        {/* ============================== HERO ============================== */}
        <section className="relative flex min-h-[320px] items-center overflow-hidden pt-20 sm:min-h-[380px] lg:min-h-[420px]">
          <Image
            src="/images/Luxury-perfume-advertisement.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="fx-kenburns object-cover object-[65%_40%] sm:object-[70%_40%]"
          />
          {/* stronger overlay on mobile so the text stays readable over the bottle */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25 sm:via-black/40 sm:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg to-transparent" />

          {/* floating gold dust */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {[12, 28, 46, 63, 80].map((left, i) => (
              <span
                key={left}
                style={{
                  left: `${left}%`,
                  animationDelay: `${i * 1.3}s`,
                  animationDuration: `${7 + i}s`,
                }}
                className="fx-dust absolute bottom-0 h-1.5 w-1.5 rounded-full bg-gold-soft/70 blur-[1px]"
              />
            ))}
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-12">
            <div
              className="fx-rise flex items-center gap-3"
              style={{ animationDelay: "0.1s" }}
            >
              <span className="fx-line h-px w-10 bg-gold sm:w-12" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-gold-soft sm:text-[11px] sm:tracking-[0.35em]">
                Our Journal
              </span>
            </div>

            <h1
              className="fx-rise mt-3 font-display text-5xl text-gold-gradient sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.3s" }}
            >
              Journal
            </h1>

            <p
              className="fx-rise mt-3 max-w-[16rem] font-display text-lg italic leading-snug text-ivory sm:max-w-xs sm:text-xl lg:max-w-sm lg:text-2xl"
              style={{ animationDelay: "0.55s" }}
            >
              Stories, insights and inspiration from the world of AURELLE.
            </p>
          </div>
        </section>

        {/* ======================= FILTERS + ARTICLES ======================= */}
        <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-14 lg:px-12">
          {/* mobile: one swipeable row  |  sm+: wrapped and centered */}
          <Reveal>
            <div
              className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
              role="tablist"
            >
              {categories.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active === c}
                  onClick={(e) => {
                    setActive(c);
                    e.currentTarget.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-5 py-2 text-[13px] tracking-wide transition-all duration-300 sm:px-6 sm:py-2.5 sm:text-sm ${
                    active === c
                      ? "border-gold bg-gold-soft text-black shadow-[0_0_24px_rgba(201,162,75,0.35)]"
                      : "border-gold/40 text-ivory hover:border-gold hover:text-gold-soft"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>

          {/* key={active} replays the stagger on every filter change */}
          <div
            key={active}
            className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-2"
          >
            {list.length === 0 && (
              <p className="fx-rise col-span-full py-16 text-center font-display text-xl italic text-muted sm:py-20 sm:text-2xl">
                New stories are coming soon.
              </p>
            )}

            {list.map((a, i) => (
              <article
                key={a.slug}
                style={{ animationDelay: `${i * 120}ms` }}
                className="fx-rise group"
              >
                <Link
                  href={`/journal/${a.slug}`}
                  className="grid h-full grid-cols-1 overflow-hidden rounded-xl border border-gold/40 bg-gradient-to-br from-[#14100a] to-black transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-[0_10px_50px_rgba(201,162,75,0.2)] active:border-gold sm:min-h-[260px] sm:grid-cols-[42%_58%] lg:min-h-[280px]"
                >
                  {/* image */}
                  <div className="relative h-52 overflow-hidden sm:h-auto">
                    <Image
                      src={a.image}
                      alt={a.title}
                      fill
                      sizes="(min-width:1024px) 22vw, (min-width:640px) 40vw, 100vw"
                      className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-black/30" />
                    <span className="fx-shine absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-white/10 group-hover:left-[150%]" />
                  </div>

                  {/* text */}
                  <div className="flex flex-col justify-center gap-3 p-5 sm:gap-4 sm:p-7 lg:p-8">
                    <span className="flex items-center gap-2 text-xs text-ivory/80">
                      <CalendarDays size={14} className="text-gold" />
                      {a.date}
                    </span>

                    <h3 className="font-display text-2xl leading-tight text-gold-soft transition-colors duration-300 group-hover:text-gold sm:text-3xl">
                      {a.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-ivory/80">
                      {a.excerpt}
                    </p>

                    {/* <span className="mt-2 inline-flex items-center gap-2 text-sm text-gold-soft sm:mt-4">
                      Read More
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-2"
                      />
                    </span> */}
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* <Footer /> */}
    </>
  );
}