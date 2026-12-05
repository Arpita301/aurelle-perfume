"use client";

import { useState } from "react";
import { Check, Heart, ShoppingBag } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";

export default function ProductActions({ product: p }) {
  const { has, toggle } = useFavorites();
  const [added, setAdded] = useState(false);
  const fav = has(p.id);

  const addToCart = () => {
    /* TODO: call your CartContext here, e.g. addItem(p) */
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="mt-8 flex flex-wrap gap-4">
      <button
        type="button"
        onClick={addToCart}
        className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-gold-soft to-gold px-10 py-3.5 font-body text-sm font-medium tracking-[0.15em] text-black transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft"
      >
        {added ? <Check size={18} /> : <ShoppingBag size={18} strokeWidth={1.6} />}
        {added ? "ADDED TO CART" : "ADD TO CART"}
      </button>

      <button
        type="button"
        onClick={() => toggle(p.id)}
        aria-pressed={fav}
        className="inline-flex items-center gap-3 rounded-full border border-gold/60 px-8 py-3.5 font-body text-sm text-ivory transition hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft"
      >
        <Heart size={18} strokeWidth={1.6} className={fav ? "fx-pop fill-gold text-gold" : ""} />
        {fav ? "Saved" : "Add to Favourites"}
      </button>
    </div>
  );
}