"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Heart, Info, ShoppingBag, Star } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import { formatPrice, formatReviews } from "@/data/products";

export default function ProductCard({ product: p, index = 0 }) {
  const { has, toggle } = useFavorites();
  const [open, setOpen] = useState(false); // touch devices: tap the (i) button
  const [added, setAdded] = useState(false);
  const fav = has(p.id);

  const addToCart = () => {
    /* TODO: call your CartContext here, e.g. addItem(p) */
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article
      className="fx-rise group relative overflow-hidden rounded-2xl border border-gold/20 bg-surface transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_20px_60px_-20px_rgba(201,162,75,0.35)]"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      {/* Image + hover reveal */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-[#1a1710] to-bg">
        {/* whole image area is the link to the detail page */}
        <Link
          href={`/fragrances/${p.slug}`}
          aria-label={`View ${p.name}`}
          className="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold-soft"
        />

        <Image
          src={p.image}
          alt={p.name}
          fill
          sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
          className={`object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110 ${
            open ? "scale-110" : ""
          }`}
        />

        {/* badge */}
        {p.badge && (
          <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-gradient-to-r from-gold-soft to-gold px-3 py-1 font-body text-[11px] font-medium text-black">
            {p.badge}
          </span>
        )}

        {/* favourite */}
        <button
          type="button"
          onClick={() => toggle(p.id)}
          aria-pressed={fav}
          aria-label={fav ? `Remove ${p.name} from favourites` : `Add ${p.name} to favourites`}
          className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-ivory backdrop-blur-sm transition hover:bg-black/80 hover:text-gold focus-visible:outline-2 focus-visible:outline-gold-soft"
        >
          <Heart
            size={18}
            strokeWidth={1.6}
            className={fav ? "fx-pop fill-gold text-gold" : ""}
          />
        </button>

        {/* touch-only info toggle (hover does not exist on phones) */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Show fragrance notes"
          aria-expanded={open}
          className="absolute bottom-3 right-3 z-30 hidden h-9 w-9 items-center justify-center rounded-full bg-black/60 text-gold backdrop-blur-sm [@media(hover:none)]:flex"
        >
          <Info size={18} strokeWidth={1.6} />
        </button>

        {/* hover panel */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 translate-y-6 bg-gradient-to-t from-black via-black/90 to-transparent px-5 pb-5 pt-20 opacity-0 transition-all duration-500 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 ${
            open ? "translate-y-0 opacity-100" : ""
          }`}
        >
          <dl className="space-y-2 font-body text-xs">
            {[
              ["Top", p.notes.top],
              ["Heart", p.notes.heart],
              ["Base", p.notes.base],
            ].map(([label, value]) => (
              <div key={label} className="flex gap-3">
                <dt className="w-10 shrink-0 tracking-[0.2em] text-gold uppercase">{label}</dt>
                <dd className="text-ivory/85">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 flex items-center justify-between border-t border-gold/20 pt-3 font-body text-xs">
            <span className="text-muted">
              {p.size} · {p.concentration}
            </span>
            <span className="flex items-center gap-1 text-gold-soft">
              Details <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="px-5 pb-5 pt-4 text-center">
        <h3 className="font-display text-2xl text-ivory">{p.name}</h3>
        <p className="mt-1 font-body text-xs text-muted">{p.tagline}</p>

        <div className="mt-3 flex items-center justify-center gap-1.5 font-body text-xs text-ivory/80">
          <span className="flex" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                size={12}
                className={n <= Math.round(p.rating) ? "fill-gold text-gold" : "text-gold/30"}
              />
            ))}
          </span>
          <span>
            {p.rating} ({formatReviews(p.reviews)})
          </span>
        </div>

        <p className="mt-3 flex items-baseline justify-center gap-2 font-display text-2xl text-gold-soft">
          {formatPrice(p.price)}
          {p.mrp && (
            <span className="font-body text-xs text-muted line-through">{formatPrice(p.mrp)}</span>
          )}
        </p>

        <button
          type="button"
          onClick={addToCart}
          className={`mt-4 inline-flex items-center gap-2 rounded-md border px-5 py-2 font-body text-sm transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft ${
            added
              ? "border-gold bg-gold text-black"
              : "border-gold/60 text-ivory hover:border-gold hover:bg-gold hover:text-black"
          }`}
        >
          {added ? <Check size={16} /> : <ShoppingBag size={16} strokeWidth={1.5} />}
          {added ? "Added" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}