"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Banknote,
  Check,
  ChevronDown,
  CreditCard,
  Lock,
  Smartphone,
  Truck,
  Zap,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Demo data: replace with your cart context / API                    */
/* ------------------------------------------------------------------ */
const IMG = { product: "/images/signature-collection.png" };

const ITEMS = [
  { id: "signature-edp", name: "Aurelle Signature", meta: "Eau De Parfum · 50 ml", price: 7999, qty: 1 },
  { id: "nuit-dor-edp", name: "Nuit d'Or", meta: "Eau De Parfum · 50 ml", price: 9499, qty: 1 },
  { id: "rose-eclat-edp", name: "Rose Éclat", meta: "Eau De Parfum · 30 ml", price: 6499, qty: 2 },
];

const FREE_SHIPPING_AT = 15000;

const SHIPPING = [
  { key: "standard", label: "Standard Delivery", note: "4–6 business days", fee: 199, icon: Truck },
  { key: "express", label: "Express Delivery", note: "1–2 business days", fee: 449, icon: Zap },
];

const PAYMENTS = [
  { key: "upi", label: "UPI", note: "Google Pay, PhonePe, Paytm", icon: Smartphone },
  { key: "card", label: "Credit / Debit Card", note: "Visa, Mastercard, RuPay", icon: CreditCard },
  { key: "cod", label: "Cash on Delivery", note: "Pay when it arrives", icon: Banknote },
];

const STATES = [
  "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
  "Maharashtra", "Odisha", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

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

// text-base on mobile stops iOS Safari zooming into inputs
const INPUT_BASE =
  "w-full rounded-lg border bg-black/40 px-4 py-3 text-base text-ivory outline-none transition placeholder:text-muted focus:border-gold sm:text-sm";

function Field({ label, error, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs uppercase tracking-[0.15em] text-gold-soft">{label}</span>
      <div className="mt-1.5">{children}</div>
      {error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
    </label>
  );
}

function Section({ step, title, children }) {
  return (
    <motion.section {...fadeUp(0.1)} className={`${CARD} p-4 sm:p-6`}>
      <h2 className="flex items-center gap-3 font-display text-xl text-ivory sm:text-2xl">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold text-sm text-gold">
          {step}
        </span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </motion.section>
  );
}

function Choice({ checked, onSelect, icon: Icon, label, note, right, name }) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3.5 transition sm:p-4 ${
        checked ? "border-gold bg-gold/10" : "border-gold/25 hover:border-gold/60"
      }`}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
          checked ? "border-gold bg-gold text-black" : "border-gold/50"
        }`}
      >
        {checked && <Check size={12} strokeWidth={3} />}
      </span>
      <Icon size={22} strokeWidth={1.3} className="shrink-0 text-gold" />
      <span className="min-w-0 flex-1">
        <span className="block text-sm text-ivory">{label}</span>
        <span className="block text-xs text-ivory/60">{note}</span>
      </span>
      {right && <span className="shrink-0 text-sm text-ivory">{right}</span>}
    </label>
  );
}

/* ------------------------------------------------------------------ */
/*  Order summary                                                      */
/* ------------------------------------------------------------------ */
function SummaryBody({ subtotal, shippingFee, total }) {
  return (
    <>
      <ul className="space-y-4">
        {ITEMS.map((i) => (
          <li key={i.id} className="flex items-center gap-3">
            <div className="relative shrink-0">
              <img
                src={IMG.product}
                alt=""
                className="h-16 w-16 rounded-lg border border-gold/30 object-cover"
              />
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-medium text-black">
                {i.qty}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-ivory">{i.name}</p>
              <p className="truncate text-xs text-ivory/60">{i.meta}</p>
            </div>
            <p className="shrink-0 text-sm text-ivory">{money(i.price * i.qty)}</p>
          </li>
        ))}
      </ul>

      <dl className="mt-5 space-y-3 border-t border-gold/20 pt-5 text-sm">
        <div className="flex justify-between text-ivory/90">
          <dt>Subtotal</dt>
          <dd>{money(subtotal)}</dd>
        </div>
        <div className="flex justify-between text-ivory/90">
          <dt>Shipping</dt>
          <dd>{shippingFee === 0 ? "Free" : money(shippingFee)}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-gold/20 pt-4">
          <dt className="font-display text-xl text-ivory">Total</dt>
          <dd className="font-display text-3xl text-gold-gradient">{money(total)}</dd>
        </div>
      </dl>
    </>
  );
}

function Summary({ subtotal, shippingFee, total }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile: collapsible */}
      <div className={`${CARD} lg:hidden`}>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-3 p-4 text-left"
        >
          <span className="flex items-center gap-2 text-sm text-gold-soft">
            {open ? "Hide" : "Show"} order summary
            <ChevronDown
              size={16}
              className={`transition-transform ${open ? "rotate-180" : ""}`}
            />
          </span>
          <span className="font-display text-xl text-gold-gradient">{money(total)}</span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="border-t border-gold/20 p-4">
                <SummaryBody subtotal={subtotal} shippingFee={shippingFee} total={total} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop: sticky card */}
      <aside className={`${CARD} sticky top-24 hidden h-fit p-6 lg:block`}>
        <h2 className="mb-5 font-display text-2xl text-ivory">Order Summary</h2>
        <SummaryBody subtotal={subtotal} shippingFee={shippingFee} total={total} />
      </aside>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Success screen                                                     */
/* ------------------------------------------------------------------ */
function Success({ orderId, email }) {
  return (
    <motion.div
      {...fadeUp(0.1)}
      className={`${CARD} mx-auto flex max-w-xl flex-col items-center gap-4 px-6 py-14 text-center sm:py-20`}
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold text-gold">
        <Check size={32} strokeWidth={1.5} />
      </span>
      <h2 className="font-display text-3xl text-gold-gradient sm:text-4xl">
        Thank you for your order
      </h2>
      <p className="text-sm text-ivory/80">
        Order <span className="text-gold-soft">#{orderId}</span> is confirmed. A receipt
        will be sent to <span className="break-all text-ivory">{email}</span>.
      </p>
      <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Link
          href="/account"
          className="rounded-full bg-gradient-to-r from-gold-soft to-gold px-8 py-3 text-sm font-medium text-black transition hover:shadow-[0_0_30px_rgba(201,162,75,0.5)]"
        >
          View My Orders
        </Link>
        <Link
          href="/fragrances"
          className="rounded-full border border-gold/60 px-8 py-3 text-sm text-ivory transition hover:bg-gold hover:text-black"
        >
          Continue Shopping
        </Link>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
const EMPTY = {
  email: "",
  phone: "",
  name: "",
  address: "",
  apartment: "",
  city: "",
  state: "",
  pin: "",
};

export default function CheckoutPage() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [shipping, setShipping] = useState("standard");
  const [payment, setPayment] = useState("upi");
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState("");

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: "" }));
  };

  const { subtotal, shippingFee, total } = useMemo(() => {
    const subtotal = ITEMS.reduce((s, i) => s + i.price * i.qty, 0);
    const method = SHIPPING.find((s) => s.key === shipping);
    // Free standard shipping above the threshold, same rule as the cart
    const shippingFee =
      shipping === "standard" && subtotal >= FREE_SHIPPING_AT ? 0 : method.fee;
    return { subtotal, shippingFee, total: subtotal + shippingFee };
  }, [shipping]);

  const validate = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, "")))
      e.phone = "Enter a 10-digit mobile number.";
    if (form.name.trim().length < 2) e.name = "Enter your full name.";
    if (form.address.trim().length < 5) e.address = "Enter your street address.";
    if (!form.city.trim()) e.city = "Enter your city.";
    if (!form.state) e.state = "Select a state.";
    if (!/^\d{6}$/.test(form.pin)) e.pin = "Enter a 6-digit PIN code.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) {
      // Bring the first error into view (helpful on phones)
      setTimeout(() => {
        document
          .querySelector("[data-invalid='true']")
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 0);
      return;
    }
    setPlacing(true);
    // TODO: create the order on your server, then open your payment
    // gateway (e.g. Razorpay) with the order id. Never collect or store
    // raw card numbers in your own form.
    await new Promise((r) => setTimeout(r, 1200));
    setOrderId(`AU-${Math.floor(10000 + Math.random() * 90000)}`);
    setPlacing(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const inputProps = (k) => ({
    value: form[k],
    onChange: set(k),
    "data-invalid": errors[k] ? "true" : undefined,
    "aria-invalid": errors[k] ? true : undefined,
    className: `${INPUT_BASE} ${errors[k] ? "border-red-400/70" : "border-gold/30"}`,
  });

  return (
    <main className="min-h-screen overflow-x-hidden bg-bg text-ivory">
      <div className="mx-auto max-w-[1300px] px-4 pb-12 pt-24 sm:px-8 sm:pt-28 md:px-12">
        {orderId ? (
          <Success orderId={orderId} email={form.email} />
        ) : (
          <>
            <motion.div {...fadeUp(0.05)}>
              <Link
                href="/cart"
                className="group inline-flex items-center gap-2 text-sm text-gold-soft transition hover:text-gold"
              >
                <ArrowLeft
                  size={16}
                  className="transition-transform group-hover:-translate-x-1"
                />
                Back to cart
              </Link>
              <h1 className="mt-4 font-display text-4xl font-medium leading-none text-gold-gradient sm:text-5xl md:text-6xl">
                Checkout
              </h1>
            </motion.div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px]"
            >
              {/* Mobile summary sits on top */}
              <div className="lg:order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <Summary subtotal={subtotal} shippingFee={shippingFee} total={total} />
              </div>

              <div className="min-w-0 space-y-6 lg:order-1 lg:col-start-1 lg:row-start-1">
                {/* 1. Contact */}
                <Section step="1" title="Contact">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Email" error={errors.email}>
                      <input
                        {...inputProps("email")}
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                      />
                    </Field>
                    <Field label="Mobile" error={errors.phone}>
                      <input
                        {...inputProps("phone")}
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        placeholder="98765 43210"
                        maxLength={11}
                      />
                    </Field>
                  </div>
                </Section>

                {/* 2. Shipping address */}
                <Section step="2" title="Shipping Address">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full name" error={errors.name} className="sm:col-span-2">
                      <input
                        {...inputProps("name")}
                        autoComplete="name"
                        placeholder="John Doe"
                      />
                    </Field>
                    <Field label="Address" error={errors.address} className="sm:col-span-2">
                      <input
                        {...inputProps("address")}
                        autoComplete="address-line1"
                        placeholder="House no., street, area"
                      />
                    </Field>
                    <Field label="Apartment, landmark (optional)" className="sm:col-span-2">
                      <input
                        value={form.apartment}
                        onChange={set("apartment")}
                        autoComplete="address-line2"
                        className={`${INPUT_BASE} border-gold/30`}
                        placeholder="Flat, floor, landmark"
                      />
                    </Field>
                    <Field label="City" error={errors.city}>
                      <input
                        {...inputProps("city")}
                        autoComplete="address-level2"
                        placeholder="Kolkata"
                      />
                    </Field>
                    <Field label="PIN code" error={errors.pin}>
                      <input
                        {...inputProps("pin")}
                        inputMode="numeric"
                        autoComplete="postal-code"
                        maxLength={6}
                        placeholder="700016"
                      />
                    </Field>
                    <Field label="State" error={errors.state} className="sm:col-span-2">
                      <select
                        {...inputProps("state")}
                        autoComplete="address-level1"
                      >
                        <option value="">Select state</option>
                        {STATES.map((s) => (
                          <option key={s} value={s} className="bg-black">
                            {s}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                </Section>

                {/* 3. Delivery */}
                <Section step="3" title="Delivery Method">
                  <div className="space-y-3">
                    {SHIPPING.map((s) => {
                      const fee =
                        s.key === "standard" && subtotal >= FREE_SHIPPING_AT ? 0 : s.fee;
                      return (
                        <Choice
                          key={s.key}
                          name="shipping"
                          checked={shipping === s.key}
                          onSelect={() => setShipping(s.key)}
                          icon={s.icon}
                          label={s.label}
                          note={s.note}
                          right={fee === 0 ? "Free" : money(fee)}
                        />
                      );
                    })}
                  </div>
                </Section>

                {/* 4. Payment */}
                <Section step="4" title="Payment">
                  <div className="space-y-3">
                    {PAYMENTS.map((p) => (
                      <Choice
                        key={p.key}
                        name="payment"
                        checked={payment === p.key}
                        onSelect={() => setPayment(p.key)}
                        icon={p.icon}
                        label={p.label}
                        note={p.note}
                      />
                    ))}
                  </div>
                  <p className="mt-4 flex items-center gap-2 text-xs text-ivory/60">
                    <Lock size={14} className="shrink-0 text-gold" />
                    {payment === "cod"
                      ? "Pay in cash or by UPI to the delivery partner."
                      : "You'll complete payment securely on the next step."}
                  </p>
                </Section>

                <button
                  type="submit"
                  disabled={placing}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-soft to-gold px-8 py-4 text-sm font-medium text-black transition hover:shadow-[0_0_30px_rgba(201,162,75,0.5)] disabled:opacity-60"
                >
                  <Lock size={16} />
                  {placing
                    ? "Placing order…"
                    : payment === "cod"
                    ? `Place Order · ${money(total)}`
                    : `Pay ${money(total)}`}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </main>
  );
}