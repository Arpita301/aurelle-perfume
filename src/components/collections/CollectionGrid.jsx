"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import AnimatedText from "@/components/ui/AnimatedText";
import { collections } from "@/data/collections";

export default function CollectionGrid() {
  return (
    <section
      id="collections"
      className="mx-auto max-w-[1500px] scroll-mt-20 px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
        {collections.map((c, i) => (
          <motion.article
            key={c.slug}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: (i % 2) * 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="group relative min-h-[300px] overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-br from-[#1a1308] via-black to-black sm:min-h-[340px] lg:min-h-[370px]"
          >
            {/* image on the right */}
            <Image
              src={c.image}
              alt={c.title}
              fill
              sizes="(min-width:768px) 50vw, 100vw"
              className="object-cover object-[75%_center] opacity-90 transition duration-[1400ms] group-hover:scale-105 sm:object-contain sm:object-right"
            />
            {/* readability gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent sm:via-black/40" />

            <div className="relative z-10 flex h-full min-h-[300px] max-w-[62%] flex-col justify-center p-6 sm:min-h-[340px] sm:max-w-[55%] sm:p-9 lg:min-h-[370px]">
              <AnimatedText
                as="h3"
                text={c.title}
                className="font-display text-3xl leading-tight text-gold-soft sm:text-4xl"
              />
              <AnimatedText
                as="p"
                text={c.text}
                className="mt-3 text-sm text-ivory/80 sm:text-[15px]"
                delay={300}
                stagger={40}
              />
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="mt-6"
              >
                <Link
                  href={`/collections/${c.slug}`}
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-medium text-black transition hover:bg-gold-soft"
                >
                  Explore Collection
                  <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}