"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    // TODO: connect to your API
    setDone(true);
    setEmail("");
  };

  return (
    <section
      className="relative bg-cover bg-center"
      style={{ backgroundImage: "url('/images/collections/newsletter-bg.png')" }}
    >
      <div className="absolute inset-0 bg-black/55 md:bg-black/30" />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-5 py-16 text-center sm:py-20">
        <AnimatedText
          as="h2"
          text="Stay in the Fragrance Loop"
          className="font-display text-3xl text-gold-soft sm:text-4xl"
        />
        <AnimatedText
          as="p"
          text="Be the first to know about new collections, exclusive offers and more."
          className="mt-3 text-xs text-ivory/80 sm:text-sm"
          delay={300}
          stagger={30}
        />
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:gap-0 sm:rounded-full sm:border sm:border-gold/50 sm:bg-black/50 sm:p-1"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            aria-label="Email address"
            className="w-full rounded-full border border-gold/50 bg-black/50 px-5 py-3 text-sm text-ivory outline-none placeholder:text-muted focus:border-gold sm:flex-1 sm:border-0 sm:bg-transparent"
          />
          <button className="rounded-full bg-gold px-7 py-3 text-sm font-medium text-black transition hover:bg-gold-soft">
            {done ? "Subscribed ✓" : "Subscribe"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}