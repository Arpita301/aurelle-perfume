"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Gem,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Images (point these at images you already have)                    */
/* ------------------------------------------------------------------ */
const IMG = {
  hero: "/images/account-img.jpg",
  product: "/images/lumiere-blanc.png",
};

/* ------------------------------------------------------------------ */
/*  Demo data: replace with your cart context / API                    */
/* ------------------------------------------------------------------ */
const INITIAL_ITEMS = [
  {
    id: "signature-edp",
    name: "Aurelle Signature",
    type: "Eau De Parfum",
    size: "50 ml",
    price: 7999,
    qty: 1,
    image: IMG.product,
  },
  {
    id: "nuit-dor-edp",
    name: "Nuit d'Or",
    type: "Eau De Parfum",
    size: "50 ml",
    price: 9499,
    qty: 1,
    image: IMG.product,
  },
  {
    id: "rose-eclat-edp",
    name: "Rose Éclat",
    type: "Eau De Parfum",
    size: "30 ml",
    price: 6499,
    qty: 2,
    image: IMG.product,
  },
];

const FREE_SHIPPING_AT = 15000;
const SHIPPING_FEE = 199;
const PROMOS = { AURELLE10: 0.1 }; // code -> discount rate

/* ------------------------------------------------------------------ */
/*  Shared bits                                                        */
/* ------------------------------------------------------------------ */
const EASE = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

const CARD = "rounded-xl border border-gold/30 bg-black/40";

const money = (n) => `₹${n.toLocaleString("en-IN")}`;

/* ------------------------------------------------------------------ */
/*  Quantity stepper                                                   */
/* ------------------------------------------------------------------ */
function Qty({ value, onChange, name }) {
  return (
    <div className="inline-flex items-center rounded-full border border-gold/40">
      <button
        type="button"
        aria-label={`Decrease quantity of ${name}`}
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        className="flex h-9 w-9 items-center justify-center text-gold transition hover:text-ivory disabled:opacity-30"
      >
        <Minus size={16} />
      </button>
      <span className="w-8 text-center text-sm text-ivory" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label={`Increase quantity of ${name}`}
        onClick={() => onChange(value + 1)}
        disabled={value >= 10}
        className="flex h-9 w-9 items-center justify-center text-gold transition hover:text-ivory disabled:opacity-30"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Cart line                                                          */
/* ------------------------------------------------------------------ */
function CartItem({ item, onQty, onRemove }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.4, ease: EASE }}
      className={`${CARD} p-4 sm:p-5`}
    >
      <div className="flex gap-4 sm:gap-5">
        <img
          src={item.image}
          alt={item.name}
          className="h-24 w-24 shrink-0 rounded-lg border border-gold/30 object-cover sm:h-32 sm:w-32"
        />

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-lg leading-tight text-ivory sm:text-2xl">
                {item.name}
              </h3>
              <p className="mt-1 text-xs text-gold-soft sm:text-sm">
                {item.type} · {item.size}
              </p>
              <p className="mt-1 text-sm text-ivory/70 sm:hidden">
                {money(item.price)} each
              </p>
            </div>
            <button
              type="button"
              aria-label={`Remove ${item.name}`}
              onClick={() => onRemove(item.id)}
              className="shrink-0 rounded-full p-2 text-ivory/60 transition hover:bg-gold/10 hover:text-gold"
            >
              <Trash2 size={18} strokeWidth={1.4} />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Qty
              value={item.qty}
              name={item.name}
              onChange={(q) => onQty(item.id, q)}
            />
            <div className="text-right">
              <p className="hidden text-xs text-ivory/60 sm:block">
                {money(item.price)} each
              </p>
              <p className="font-display text-xl text-gold-gradient sm:text-2xl">
                {money(item.price * item.qty)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.li>
  );
}

/* ------------------------------------------------------------------ */
/*  Order summary                                                      */
/* ------------------------------------------------------------------ */
function Summary({ subtotal, discount, shipping, total, promo, setPromo, applied, onApply, error }) {
  const remaining = Math.max(0, FREE_SHIPPING_AT - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_AT) * 100);

  return (
    <aside className={`${CARD} h-fit p-5 sm:p-6 lg:sticky lg:top-24`}>
      <h2 className="font-display text-2xl text-ivory sm:text-3xl">Order Summary</h2>

      {/* Free shipping progress */}
      <div className="mt-5">
        <div className="flex items-center gap-2 text-xs text-gold-soft sm:text-sm">
          <Truck size={16} strokeWidth={1.4} />
          {remaining > 0
            ? `Add ${money(remaining)} more for free shipping`
            : "You've unlocked free shipping"}
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gold/15">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-gold-soft to-gold"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: EASE }}
          />
        </div>
      </div>

      {/* Promo code */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onApply();
        }}
        className="mt-6"
      >
        <label htmlFor="promo" className="text-xs uppercase tracking-[0.2em] text-gold-soft">
          Promo code
        </label>
        <div className="mt-2 flex gap-2">
          <div className="relative min-w-0 flex-1">
            <Tag
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gold"
            />
            <input
              id="promo"
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
              placeholder="Enter code"
              autoCapitalize="characters"
              className="w-full rounded-lg border border-gold/30 bg-black/40 py-3 pl-10 pr-3 text-base uppercase text-ivory outline-none transition placeholder:normal-case placeholder:text-muted focus:border-gold sm:text-sm"
            />
          </div>
          <button
            type="submit"
            className="shrink-0 rounded-lg border border-gold/60 px-5 text-sm text-ivory transition hover:bg-gold hover:text-black"
          >
            Apply
          </button>
        </div>
        {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
        {applied && !error && (
          <p className="mt-2 text-xs text-gold-soft">Code {applied} applied.</p>
        )}
      </form>

      {/* Totals */}
      <dl className="mt-6 space-y-3 border-t border-gold/20 pt-5 text-sm">
        <div className="flex justify-between text-ivory/90">
          <dt>Subtotal</dt>
          <dd>{money(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-gold-soft">
            <dt>Discount</dt>
            <dd>-{money(discount)}</dd>
          </div>
        )}
        <div className="flex justify-between text-ivory/90">
          <dt>Shipping</dt>
          <dd>{shipping === 0 ? "Free" : money(shipping)}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-gold/20 pt-4">
          <dt className="font-display text-xl text-ivory">Total</dt>
          <dd className="font-display text-3xl text-gold-gradient">{money(total)}</dd>
        </div>
      </dl>

      <Link
        href="/checkout"
        className="group mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-soft to-gold px-8 py-3.5 text-sm font-medium text-black transition hover:shadow-[0_0_30px_rgba(201,162,75,0.5)]"
      >
        <Lock size={16} />
        Proceed to Checkout
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </Link>

      <Link
        href="/fragrances"
        className="mt-4 block text-center text-sm text-gold-soft transition hover:text-gold"
      >
        Continue Shopping
      </Link>

      <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-ivory/60">
        <Gem size={14} strokeWidth={1.2} className="text-gold" />
        Complimentary gift packaging on every order
      </p>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/*  Empty state                                                        */
/* ------------------------------------------------------------------ */
function EmptyCart() {
  return (
    <motion.div
      {...fadeUp(0.1)}
      className={`${CARD} mx-auto flex max-w-xl flex-col items-center gap-4 px-6 py-14 text-center sm:py-20`}
    >
      <ShoppingBag size={40} strokeWidth={1} className="text-gold" />
      <h2 className="font-display text-3xl text-gold-gradient">Your cart is empty</h2>
      <p className="max-w-xs text-sm text-ivory/80">
        Discover a fragrance crafted to be remembered.
      </p>
      <Link
        href="/fragrances"
        className="mt-2 rounded-full bg-gradient-to-r from-gold-soft to-gold px-8 py-3 text-sm font-medium text-black transition hover:shadow-[0_0_30px_rgba(201,162,75,0.5)]"
      >
        Browse Fragrances
      </Link>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function CartPage() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [promo, setPromo] = useState("");
  const [applied, setApplied] = useState("");
  const [error, setError] = useState("");

  const setQty = (id, qty) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.min(10, Math.max(1, qty)) } : i))
    );

  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const applyPromo = () => {
    const code = promo.trim().toUpperCase();
    if (!code) return;
    if (PROMOS[code]) {
      setApplied(code);
      setError("");
    } else {
      setApplied("");
      setError("That code isn't valid.");
    }
  };

  const { subtotal, discount, shipping, total, count } = useMemo(() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const count = items.reduce((s, i) => s + i.qty, 0);
    const discount = applied ? Math.round(subtotal * PROMOS[applied]) : 0;
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;
    return { subtotal, discount, shipping, total: subtotal - discount + shipping, count };
  }, [items, applied]);

  return (
    <main className="overflow-x-hidden bg-bg text-ivory">
      {/* Hero */}
      <section className="relative h-[220px] w-full overflow-hidden sm:h-[280px] md:h-[340px]">
        <img
          src={IMG.hero}
          alt=""
          className="absolute inset-y-0 right-0 h-full w-full object-cover object-[75%_50%] md:w-[80%]"
        />
        <div className="absolute inset-0 bg-black/60 md:bg-gradient-to-r md:from-black md:via-black/50 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col justify-center px-5 pt-16 sm:px-8 md:px-12">
          <motion.div {...fadeUp(0.1)} className="flex items-center gap-3 md:gap-4">
            <span className="h-px w-8 bg-gold/70 md:w-14" />
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold-soft sm:text-xs md:tracking-[0.4em]">
              Shopping Bag
            </p>
          </motion.div>
          <motion.h1
            {...fadeUp(0.25)}
            className="font-display mt-4 text-4xl font-medium leading-none text-gold-gradient sm:text-6xl md:text-7xl"
          >
            Your Cart
          </motion.h1>
          {items.length > 0 && (
            <motion.p
              {...fadeUp(0.4)}
              className="font-display mt-3 text-base italic text-ivory/90 sm:text-xl"
            >
              {count} {count === 1 ? "item" : "items"} ready for you.
            </motion.p>
          )}
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-[1500px] px-4 py-6 sm:px-8 sm:py-8 md:px-12 lg:py-10">
        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px]">
            <ul className="min-w-0 space-y-4">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <CartItem key={item.id} item={item} onQty={setQty} onRemove={remove} />
                ))}
              </AnimatePresence>
            </ul>

            <Summary
              subtotal={subtotal}
              discount={discount}
              shipping={shipping}
              total={total}
              promo={promo}
              setPromo={setPromo}
              applied={applied}
              onApply={applyPromo}
              error={error}
            />
          </div>
        )}
      </section>
    </main>
  );
}