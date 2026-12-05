"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import AnimatedText from "@/components/ui/AnimatedText";

export default function CollectionsHero() {
  return (
    <section className="relative overflow-hidden bg-bg">
      <div className="grid lg:min-h-[100svh] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* ───────── VIDEO ───────── */}
        <div className="relative order-first h-[60svh] min-h-[360px] w-full overflow-hidden lg:order-last lg:h-[100svh]">
          <motion.div
            initial={{ scale: 1.12, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <video
              className="absolute inset-0 h-full w-full object-cover object-center"
              src="/videos/collection-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden
            />
          </motion.div>

          {/* Soft blend into the text panel (desktop: left edge) */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[45%] bg-gradient-to-r from-bg via-bg/60 to-transparent lg:block" />
          {/* Soft blend into the text (mobile: bottom edge) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-bg via-bg/70 to-transparent lg:hidden" />
          {/* Navbar scrim so links stay readable over the bright video */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
          {/* Bottom fade into the next section */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-32 bg-gradient-to-t from-bg to-transparent lg:block" />
          {/* Gentle vignette for depth */}
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_140px_rgba(0,0,0,0.45)]" />
        </div>

        {/* ───────── TEXT ───────── */}
        <div className="relative z-10 -mt-16 flex flex-col justify-center px-5 pb-20 sm:px-10 lg:mt-0 lg:px-12 lg:pb-0 lg:pl-[max(3rem,calc((100vw-1500px)/2+3rem))] lg:pr-6 lg:pt-24">
          {/* Soft gold glow behind the heading */}
          <div className="pointer-events-none absolute -left-24 top-1/2 hidden h-80 w-80 -translate-y-1/2 rounded-full bg-gold/10 blur-[110px] lg:block" />

          <div className="relative">
            <div className="mb-6 flex items-center gap-4">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8 }}
                style={{ originX: 0 }}
                className="h-px w-10 bg-gold sm:w-14"
              />
              <AnimatedText
                as="span"
                text="Our Collections"
                className="text-[11px] uppercase tracking-[0.4em] text-gold"
                stagger={120}
              />
            </div>

            <h1 className="font-display text-[clamp(2.8rem,6.2vw,5.75rem)] leading-[0.98] tracking-tight">
              <AnimatedText
                as="span"
                text="The Art of"
                className="block"
                wordClassName="text-gold-gradient"
                delay={200}
              />
              <AnimatedText
                as="span"
                text="Fragrance"
                className="block"
                wordClassName="text-gold-gradient"
                delay={500}
              />
            </h1>

            <AnimatedText
              as="p"
              text="Explore our exclusive collections, crafted for every mood and moment."
              className="mt-7 max-w-md font-display text-xl italic leading-snug text-ivory/90 sm:text-2xl"
              delay={900}
              stagger={50}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              className="mt-10"
            >
              <Link
                href="#collections"
                className="group inline-flex items-center gap-3 rounded-full border border-gold/60 px-7 py-3.5 text-sm tracking-wide text-gold transition duration-300 hover:bg-gold hover:text-black hover:shadow-[0_0_30px_rgba(212,175,55,0.35)]"
              >
                Explore All Collections
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ───────── SCROLL CUE ───────── */}
      <motion.a
        href="#collections"
        aria-label="Scroll to collections"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-gold/70 transition hover:text-gold lg:flex"
      >
        Scroll
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}