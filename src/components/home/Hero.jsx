"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowDown, Gem, Gift, Leaf } from "lucide-react";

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
    <section className="relative min-h-[680px] h-screen w-full overflow-hidden bg-bg">
      {/* Video background, pushed right and faded into black on the left */}
      <div
        className="absolute inset-y-0 right-0 w-full lg:w-[72%]"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 40%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 40%)",
        }}
      >
        <video
          className="h-full w-full object-cover"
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
      <div className="absolute inset-0 bg-black/40 lg:bg-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col justify-center px-6 pt-20 md:px-12">
        <motion.div {...fadeUp(0.2)} className="flex items-center gap-4">
          <span className="h-px w-12 bg-gold/70" />
          <p className="text-xs tracking-[0.5em] text-gold-soft uppercase">
            The New Fragrance
          </p>
        </motion.div>

        <motion.h1
          {...fadeUp(0.4)}
          className="font-display mt-4 text-[5rem] font-medium leading-none text-gold-gradient md:text-[9rem]"
        >
          Aurelle
        </motion.h1>

        <motion.p
          {...fadeUp(0.6)}
          className="font-script -mt-2 text-6xl text-gold-gradient md:text-8xl"
        >
          L&apos;Or Absolu
        </motion.p>

        <motion.p
          {...fadeUp(0.8)}
          className="font-display mt-6 text-2xl text-gold-soft md:text-3xl"
        >
          Essence of Timeless Elegance
        </motion.p>

        <motion.div {...fadeUp(1)} className="mt-10">
          <button className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-gold-soft to-gold px-9 py-4 text-base font-medium text-black transition hover:shadow-[0_0_40px_rgba(201,162,75,0.5)]">
            Discover More
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </motion.div>

        {/* Bottom features */}
        <motion.ul
          {...fadeUp(1.2)}
          className="mt-14 flex flex-wrap items-start gap-y-6"
        >
          {features.map(({ icon: Icon, label }, i) => (
            <li
              key={label}
              className={`flex w-36 flex-col items-center gap-2 text-center text-sm text-ivory ${
                i !== 0 ? "border-l border-gold/30" : ""
              }`}
            >
              <Icon size={28} strokeWidth={1.2} className="text-gold" />
              {label}
            </li>
          ))}
        </motion.ul>
      </div>

      {/* Scroll indicator */}
   {/* Scroll indicator */}
    <button
      type="button"
      aria-label="Scroll down"
      onClick={(e) =>
        e.currentTarget
          .closest("section")
          ?.nextElementSibling?.scrollIntoView({ behavior: "smooth" })
      }
      className="absolute bottom-8 left-1/2 z-10 flex h-12 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-gold/60 text-gold transition hover:bg-gold hover:text-black"
    >
      <ArrowDown size={16} />
    </button>
    </section>
  );
}