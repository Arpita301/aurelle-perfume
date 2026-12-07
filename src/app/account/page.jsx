"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Gem,
  Headphones,
  Heart,
  Home,
  LogOut,
  MapPin,
  Settings,
  ShoppingBag,
  User,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Images                                                             */
/* ------------------------------------------------------------------ */
const IMG = {
  hero: "/images/account-img.jpg",
  sidebar: "/images/Footer-img.png",
  order: "/images/signature-collection.png",
  help: "/images/story-hero.png",
};

/* ------------------------------------------------------------------ */
/*  Data (replace with real data once you have auth + an API)          */
/* ------------------------------------------------------------------ */
const USER = { name: "John Doe", email: "john.doe@example.com" };

const ORDERS = [
  {
    id: "AU-10045",
    title: "Aurelle Signature Eau De Parfum",
    date: "Dec 01, 2025",
    total: "₹7,999",
    status: "Delivered",
  },
  {
    id: "AU-10031",
    title: "Nuit d'Or Eau De Parfum",
    date: "Nov 12, 2025",
    total: "₹9,499",
    status: "Delivered",
  },
  {
    id: "AU-10012",
    title: "Rose Éclat Eau De Parfum",
    date: "Oct 03, 2025",
    total: "₹6,499",
    status: "Delivered",
  },
];

const ADDRESSES = [
  { label: "Home", lines: ["12 Park Street", "Kolkata, West Bengal 700016", "India"] },
  { label: "Office", lines: ["Salt Lake Sector V", "Kolkata, West Bengal 700091", "India"] },
];

const NAV = [
  { key: "dashboard", label: "Dashboard", icon: Home },
  { key: "orders", label: "My Orders", icon: ShoppingBag },
  { key: "wishlist", label: "Wishlist", icon: Heart },
  { key: "addresses", label: "Address Book", icon: MapPin },
  { key: "settings", label: "Account Settings", icon: Settings },
  { key: "tickets", label: "Support Tickets", icon: Headphones },
];

const STATS = [
  { icon: ShoppingBag, value: "3", label: "Total Orders" },
  { icon: Heart, value: "5", label: "Wishlist Items" },
  { icon: MapPin, value: "2", label: "Saved Addresses" },
  { icon: Headphones, value: "Active", label: "Support Tickets" },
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

// text-base on mobile prevents iOS Safari from zooming into the input
const INPUT =
  "w-full rounded-lg border border-gold/30 bg-black/40 px-4 py-3 text-base text-ivory outline-none transition placeholder:text-muted focus:border-gold sm:text-sm";

function StatusBadge({ status }) {
  return (
    <span className="inline-block rounded-full bg-green-800 px-3 py-1 text-xs text-ivory">
      {status}
    </span>
  );
}

function OrderRow({ order }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
      <div className="flex items-center gap-4 sm:contents">
        <img
          src={IMG.order}
          alt=""
          className="h-16 w-16 shrink-0 rounded-lg border border-gold/30 object-cover sm:h-24 sm:w-24"
        />
        <div className="min-w-0 flex-1 space-y-1.5">
          <p className="text-sm text-ivory sm:truncate sm:text-base">{order.title}</p>
          <p className="text-sm text-ivory/80">Order #{order.id}</p>
          <StatusBadge status={order.status} />
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-gold/20 pt-3 text-sm text-ivory sm:block sm:shrink-0 sm:space-y-1.5 sm:border-0 sm:pt-0 sm:text-right sm:text-base">
        <p>{order.date}</p>
        <p>{order.total}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Panels                                                             */
/* ------------------------------------------------------------------ */
function DashboardPanel({ go }) {
  return (
    <>
      <div className="relative">
        <p className="font-display text-xl text-ivory sm:text-2xl">Welcome Back,</p>
        <h2 className="font-display break-words text-4xl text-gold-gradient sm:text-5xl">
          {USER.name}!
        </h2>
        <p className="mt-2 text-sm text-ivory/90 sm:text-base">
          Here&apos;s what&apos;s happening with your account.
        </p>

        {/* decorative swirl */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 60"
          className="absolute right-0 top-2 hidden w-56 text-gold md:block"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M2 45 C 50 5, 110 5, 160 30 S 240 50, 252 22 C 258 8, 238 4, 234 16 C 231 26, 246 28, 250 20" />
        </svg>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-4">
        {STATS.map(({ icon: Icon, value, label }, i) => (
          <motion.div
            key={label}
            {...fadeUp(0.1 + i * 0.08)}
            className={`${CARD} flex flex-col items-center gap-1 px-3 py-5 text-center`}
          >
            <Icon size={24} strokeWidth={1.2} className="text-gold" />
            <p className="font-display text-2xl text-ivory sm:text-3xl">{value}</p>
            <p className="text-xs text-gold-soft sm:text-sm">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent order */}
      <motion.div {...fadeUp(0.4)} className={`${CARD} mt-6 p-4 sm:p-6`}>
        <div className="flex items-center justify-between gap-3 border-b border-gold/20 pb-4">
          <h3 className="font-display text-xl text-ivory sm:text-2xl">Recent Order</h3>
          <button
            onClick={() => go("orders")}
            className="group flex shrink-0 items-center gap-2 text-sm text-gold-soft transition hover:text-gold"
          >
            View All
            <span className="hidden sm:inline">Orders</span>
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>
        <div className="pt-5">
          <OrderRow order={ORDERS[0]} />
        </div>
      </motion.div>

      {/* Need help */}
      <motion.div
        {...fadeUp(0.5)}
        className={`${CARD} relative mt-6 overflow-hidden`}
      >
        <img
          src={IMG.help}
          alt=""
          className="absolute inset-y-0 right-0 h-full w-full object-cover object-right opacity-60 md:w-3/5 md:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="relative flex items-center gap-5 p-5 sm:p-8">
          <Gem size={44} strokeWidth={1} className="hidden shrink-0 text-gold sm:block" />
          <div>
            <h3 className="font-display text-2xl text-gold-soft sm:text-3xl">Need Help?</h3>
            <p className="mt-1 text-sm text-ivory/90">
              Our team is here to assist you anytime.
            </p>
            <button
              onClick={() => go("tickets")}
              className="group mt-5 inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-2.5 text-sm text-ivory transition hover:bg-gold hover:text-black"
            >
              Contact Support
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}

function OrdersPanel() {
  return (
    <>
      <h2 className="font-display text-3xl text-gold-gradient sm:text-4xl">My Orders</h2>
      <div className="mt-6 space-y-4">
        {ORDERS.map((o) => (
          <div key={o.id} className={`${CARD} p-4 sm:p-5`}>
            <OrderRow order={o} />
          </div>
        ))}
      </div>
    </>
  );
}

function WishlistPanel() {
  return (
    <>
      <h2 className="font-display text-3xl text-gold-gradient sm:text-4xl">Wishlist</h2>
      <div
        className={`${CARD} mt-6 flex flex-col items-center gap-4 p-8 text-center sm:p-10`}
      >
        <Heart size={32} strokeWidth={1.2} className="text-gold" />
        <p className="text-ivory">You have 5 items saved.</p>
        <Link
          href="/fragrances"
          className="rounded-full bg-gradient-to-r from-gold-soft to-gold px-7 py-3 text-sm font-medium text-black transition hover:shadow-[0_0_30px_rgba(201,162,75,0.5)]"
        >
          Browse Fragrances
        </Link>
      </div>
    </>
  );
}

function AddressesPanel() {
  return (
    <>
      <h2 className="font-display text-3xl text-gold-gradient sm:text-4xl">Address Book</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {ADDRESSES.map((a) => (
          <div key={a.label} className={`${CARD} p-5`}>
            <p className="font-display text-xl text-gold-soft">{a.label}</p>
            <div className="mt-2 space-y-0.5 text-sm text-ivory/90">
              {a.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          </div>
        ))}
        <button className="rounded-xl border border-dashed border-gold/40 p-5 text-sm text-gold-soft transition hover:border-gold hover:text-gold sm:col-span-2">
          + Add New Address
        </button>
      </div>
    </>
  );
}

function SettingsPanel() {
  const [saved, setSaved] = useState(false);

  return (
    <>
      <h2 className="font-display text-3xl text-gold-gradient sm:text-4xl">
        Account Settings
      </h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
          setTimeout(() => setSaved(false), 2500);
        }}
        className={`${CARD} mt-6 grid gap-4 p-4 sm:grid-cols-2 sm:p-6`}
      >
        <input className={INPUT} placeholder="Full name" defaultValue={USER.name} />
        <input
          className={INPUT}
          type="email"
          placeholder="Email"
          defaultValue={USER.email}
        />
        <input className={INPUT} type="tel" placeholder="Phone" />
        <input className={INPUT} type="password" placeholder="New password" />
        <button
          type="submit"
          className="w-full rounded-full bg-gradient-to-r from-gold-soft to-gold px-8 py-3 text-sm font-medium text-black sm:col-span-2 sm:w-fit"
        >
          {saved ? "Saved" : "Save Changes"}
        </button>
      </form>
    </>
  );
}

function TicketsPanel() {
  return (
    <>
      <h2 className="font-display text-3xl text-gold-gradient sm:text-4xl">
        Support Tickets
      </h2>
      <div
        className={`${CARD} mt-6 flex flex-wrap items-center justify-between gap-3 p-5`}
      >
        <div className="min-w-0">
          <p className="text-ivory">Ticket #SUP-2041</p>
          <p className="text-sm text-ivory/70">Question about delivery timing</p>
        </div>
        <span className="rounded-full border border-gold/60 px-3 py-1 text-xs text-gold-soft">
          Active
        </span>
      </div>
      <button className="mt-4 w-full rounded-full border border-gold/60 px-6 py-2.5 text-sm text-ivory transition hover:bg-gold hover:text-black sm:w-auto">
        New Ticket
      </button>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function AccountPage() {
  const [tab, setTab] = useState("dashboard");
  const contentRef = useRef(null);

  // On mobile/tablet the content sits below the sidebar, so bring it into view
  const selectTab = (key) => {
    setTab(key);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const panel = {
    dashboard: <DashboardPanel go={selectTab} />,
    orders: <OrdersPanel />,
    wishlist: <WishlistPanel />,
    addresses: <AddressesPanel />,
    settings: <SettingsPanel />,
    tickets: <TicketsPanel />,
  }[tab];

  const handleLogout = () => {
    // TODO: clear your auth/session here, then redirect
    window.location.href = "/";
  };

  return (
    <main className="overflow-x-hidden bg-bg text-ivory">
      {/* Hero */}
      <section className="relative h-[280px] w-full overflow-hidden sm:h-[360px] md:h-[420px]">
        <img
          src={IMG.hero}
          alt=""
          className="absolute inset-y-0 right-0 h-full w-full object-cover object-[75%_50%] md:w-[80%]"
        />
        <div className="absolute inset-0 bg-black/50 md:bg-gradient-to-r md:from-black md:via-black/50 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1500px] flex-col justify-center px-5 pt-16 sm:px-8 md:px-12">
          <motion.div {...fadeUp(0.1)} className="flex items-center gap-3 md:gap-4">
            <span className="h-px w-8 bg-gold/70 md:w-14" />
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold-soft sm:text-xs md:tracking-[0.4em]">
              My Account
            </p>
          </motion.div>
          <motion.h1
            {...fadeUp(0.25)}
            className="font-display mt-4 text-4xl font-medium leading-none text-gold-gradient sm:text-6xl md:text-7xl"
          >
            Your Account
          </motion.h1>
          <motion.p
            {...fadeUp(0.4)}
            className="font-display mt-4 max-w-xs text-base italic text-ivory/90 sm:text-xl"
          >
            Manage your profile, orders and more with ease.
          </motion.p>
        </div>
      </section>

      {/* Sidebar + content */}
      <section className="mx-auto grid max-w-[1500px] gap-5 px-4 py-6 sm:gap-6 sm:px-8 md:px-12 lg:grid-cols-[280px_1fr] lg:py-10">
        {/* Sidebar */}
        <motion.aside
          {...fadeUp(0.2)}
          className="relative min-w-0 self-start overflow-hidden rounded-2xl border border-gold/30 bg-surface/60 lg:min-h-[720px]"
        >
          {/* Profile: row on mobile, stacked on lg */}
          <div className="relative z-10 flex items-center gap-4 px-4 pt-5 lg:flex-col lg:gap-0 lg:pt-8">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold lg:h-24 lg:w-24">
              <User size={28} strokeWidth={1.2} className="text-gold lg:h-12 lg:w-12" />
            </div>
            <div className="min-w-0 lg:mt-3 lg:text-center">
              <p className="font-display truncate text-lg text-ivory lg:text-2xl">
                {USER.name}
              </p>
              <p className="truncate text-xs text-ivory/70 lg:text-sm">{USER.email}</p>
            </div>
          </div>

          {/* Nav: horizontal scroll on phones, vertical list on lg */}
          <div className="relative z-10 mt-4 lg:mt-5">
            <nav
              aria-label="Account"
              className="flex snap-x gap-2 overflow-x-auto px-3 pb-4 pr-10 [scrollbar-width:none] lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0 lg:pr-3 [&::-webkit-scrollbar]:hidden"
            >
              {NAV.map(({ key, label, icon: Icon }) => {
                const on = tab === key;
                return (
                  <button
                    key={key}
                    onClick={(e) => {
                      e.currentTarget.scrollIntoView({
                        behavior: "smooth",
                        inline: "center",
                        block: "nearest",
                      });
                      selectTab(key);
                    }}
                    aria-current={on ? "page" : undefined}
                    className={`flex shrink-0 snap-start items-center gap-2.5 whitespace-nowrap rounded-full px-4 py-2.5 text-sm transition lg:gap-3 lg:px-5 lg:py-3 ${
                      on
                        ? "bg-gradient-to-r from-gold-soft to-gold font-medium text-black"
                        : "text-ivory hover:bg-gold/10"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.4} className={on ? "" : "text-gold"} />
                    {label}
                  </button>
                );
              })}
              <button
                onClick={handleLogout}
                className="flex shrink-0 snap-start items-center gap-2.5 whitespace-nowrap rounded-full px-4 py-2.5 text-sm text-ivory transition hover:bg-gold/10 lg:gap-3 lg:px-5 lg:py-3"
              >
                <LogOut size={18} strokeWidth={1.4} className="text-gold" />
                Logout
              </button>
            </nav>

            {/* right-edge fade = "more to scroll" hint (mobile only) */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-surface to-transparent lg:hidden" />
          </div>

          {/* Flower art (desktop only) */}
          <img
            src={IMG.sidebar}
            alt=""
            className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-56 w-full object-cover object-bottom lg:block"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-40 hidden h-24 bg-gradient-to-b from-surface/60 to-transparent lg:block" />
        </motion.aside>

        {/* Content */}
        <div ref={contentRef} className="min-w-0 scroll-mt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              {panel}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}