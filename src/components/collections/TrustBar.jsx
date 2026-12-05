"use client";
import { motion } from "framer-motion";
import { Gem, Gift, Leaf } from "lucide-react";
import AnimatedText from "@/components/ui/AnimatedText";

const items = [
  { icon: Gem, label: "Premium Quality" },
  { icon: Gift, label: "Luxury Packaging" },
  { icon: Leaf, label: "Long-Lasting Fragrance" },
];

export default function TrustBar() {
  return (
    <section className="border-y border-gold/15">
      <div className="mx-auto grid max-w-5xl grid-cols-3 px-2 py-8 sm:px-6">
        {items.map(({ icon: Icon, label }, i) => (
          <div
            key={label}
            className={`flex flex-col items-center gap-3 px-1 text-center ${
              i > 0 ? "border-l border-gold/30" : ""
            }`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              <Icon className="h-6 w-6 text-gold sm:h-7 sm:w-7" strokeWidth={1.2} />
            </motion.div>
            <AnimatedText
              as="span"
              text={label}
              className="text-[11px] leading-snug text-ivory/85 sm:text-sm"
              delay={200 + i * 150}
              stagger={50}
            />
          </div>
        ))}
      </div>
    </section>
  );
}