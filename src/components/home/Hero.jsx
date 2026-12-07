"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, Gem, Gift, Leaf } from "lucide-react";
import Link from "next/link";

const features = [
  { icon: Gem, label: "Premium Quality" },
  { icon: Gift, label: "Luxury Experience" },
  { icon: Leaf, label: "Long-Lasting Fragrance" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] w-full overflow-hidden bg-bg">
      {/* Video: full width on mobile, right-aligned with left fade on desktop */}
      <div
        className="absolute inset-y-0 right-0 w-full lg:w-[72%] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_40%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_40%)]"
      >
        <video
          className="h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/videos/About-perfume.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Overlays for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/80 lg:bg-none" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-col justify-center px-5 pb-28 pt-28 sm:px-8 md:px-12 md:pt-20 lg:pb-20">
        <motion.div {...fadeUp(0.2)} className="flex items-center gap-3 md:gap-4">
          <span className="h-px w-8 bg-gold/70 md:w-12" />
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold-soft sm:text-xs md:tracking-[0.5em]">
            The New Fragrance
          </p>
        </motion.div>

        <motion.h1
          {...fadeUp(0.4)}
          className="font-display mt-4 text-[3.5rem] font-medium leading-none text-gold-gradient sm:text-[5rem] md:text-[7rem] lg:text-[9rem]"
        >
          Aurelle
        </motion.h1>

        <motion.p
          {...fadeUp(0.6)}
          className="font-script -mt-1 text-5xl text-gold-gradient sm:text-6xl md:-mt-2 md:text-7xl lg:text-8xl"
        >
          L&apos;Or Absolu
        </motion.p>

        <motion.p
          {...fadeUp(0.8)}
          className="font-display mt-5 text-lg text-gold-soft sm:text-2xl md:mt-6 md:text-3xl"
        >
          Essence of Timeless Elegance
        </motion.p>


        <motion.div {...fadeUp(1)} className="mt-8 md:mt-10">
          <Link
            href="/fragrances"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-gold-soft to-gold px-7 py-3.5 text-sm font-medium text-black transition hover:shadow-[0_0_40px_rgba(201,162,75,0.5)] md:px-9 md:py-4 md:text-base"
          >
            Discover More
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Bottom features: 3 equal columns on mobile, fixed width on desktop */}
        <motion.ul
          {...fadeUp(1.2)}
          className="mt-10 grid w-full max-w-md grid-cols-3 md:mt-14 md:flex md:max-w-none md:items-start"
        >
          {features.map(({ icon: Icon, label }, i) => (
            <li
              key={label}
              className={`flex flex-col items-center gap-2 px-1 text-center text-[11px] leading-snug text-ivory sm:text-sm md:w-36 md:px-0 ${i !== 0 ? "border-l border-gold/30" : ""
                }`}
            >
              <Icon size={24} strokeWidth={1.2} className="text-gold md:h-7 md:w-7" />
              {label}
            </li>
          ))}
        </motion.ul>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        aria-label="Scroll down"
        onClick={(e) =>
          e.currentTarget
            .closest("section")
            ?.nextElementSibling?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-6 left-1/2 z-10 flex h-11 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-gold/60 text-gold transition hover:bg-gold hover:text-black md:bottom-8 md:h-12 md:w-9"
      >
        <ArrowDown size={16} />
      </button>
    </section>
  );
}