"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search, User, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { collections } from "@/data/collections";

const links = [
  { label: "Home", href: "/" },
  {
    label: "Fragrances",
    href: "/fragrances",
    children: [
      { label: "All Fragrances", href: "/fragrances" },
      { label: "Women's Perfumes", href: "/fragrances?for=women" },
      { label: "Men's Perfumes", href: "/fragrances?for=men" },
      { label: "Unisex", href: "/fragrances?for=unisex" },
    ],
  },
  {
    label: "Collections",
    href: "/collections",
    children: [
      { label: "All Collections", href: "/collections" },
      // built from data so slugs always match the real routes
      ...collections.map((c) => ({
        label: c.title,
        href: `/collections/${c.slug}`,
      })),
    ],
  },
  { label: "Our Story", href: "/story" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

const EASE = [0.22, 1, 0.36, 1];

// Menu opens as a circle of black spreading from the toggle button,
// then the links rise in one after another.
const drawer = {
  hidden: { clipPath: "circle(0px at calc(100% - 36px) 40px)" },
  show: {
    clipPath: "circle(150% at calc(100% - 36px) 40px)",
    transition: { duration: 0.7, ease: EASE },
  },
  exit: {
    clipPath: "circle(0px at calc(100% - 36px) 40px)",
    transition: { duration: 0.45, ease: EASE },
  },
};

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const inputRef = useRef(null);
  const formRef = useRef(null);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState(null); // which mobile group is open
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileQuery, setMobileQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setExpanded(null);
  }, [pathname]);

  // lock page scroll while the mobile menu is open, close it with Escape,
  // and close it if the window grows to the desktop layout (xl = 1280px)
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false);
    const mq = window.matchMedia("(min-width: 1280px)");
    const onResize = (e) => e.matches && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [mobileOpen]);

  // focus the input when the desktop search box opens
  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  // close desktop search on Escape or outside click
  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setQuery("");
      }
    };
    const onClick = (e) => {
      if (formRef.current && !formRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [searchOpen]);

  const isActive = (href) => {
    const base = href.split("?")[0];
    return base === "/" ? pathname === "/" : pathname.startsWith(base);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/fragrances?q=${encodeURIComponent(query.trim())}`);
    setQuery("");
    setSearchOpen(false);
  };

  const handleMobileSearch = (e) => {
    e.preventDefault();
    if (!mobileQuery.trim()) return;
    router.push(`/fragrances?q=${encodeURIComponent(mobileQuery.trim())}`);
    setMobileQuery("");
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-500 ${
          mobileOpen
            ? "bg-black border-gold/30"
            : scrolled
              ? "bg-black/80 backdrop-blur-md border-gold/30"
              : "bg-transparent border-gold/20"
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-[1500px] items-center justify-between gap-6 px-6 md:px-12">
          
              {/* Logo */}
      <Link
        href="/"
        className="relative flex shrink-0 items-center"
      >
        <Image
          src="/images/Aurelle-Luxury-Perfume-Logo.png"
          alt="AURELLE Luxury Perfume"
          width={220}
          height={70}
          priority
          className="h-[60px] w-auto object-contain
                    transition-transform duration-500
                    hover:scale-105 sm:h-[70px]"
        />
      </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 xl:flex 2xl:gap-10">
            {links.map((l) => {
              const active = isActive(l.href);
              return (
                <li key={l.label} className="group relative">
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-1 whitespace-nowrap py-7 text-[15px] transition-colors group-hover:text-gold ${
                      active ? "text-gold" : "text-ivory"
                    }`}
                  >
                    {l.label}
                    {l.children && (
                      <ChevronDown
                        size={14}
                        className="transition-transform duration-300 group-hover:rotate-180"
                      />
                    )}
                  </Link>

                  {active && (
                    <span className="absolute bottom-0 left-0 h-[2px] w-full bg-gold" />
                  )}

                  {/* Dropdown */}
                  {l.children && (
                    <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <ul className="border border-gold/20 bg-black/90 py-3 backdrop-blur-md">
                        {l.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              className="block px-6 py-3 text-sm tracking-wide text-ivory/80 transition hover:bg-white/5 hover:pl-8 hover:text-gold"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right side */}
          <div className="flex shrink-0 items-center gap-5 text-ivory md:gap-6">
            {/* Desktop search: the input floats over the nav, so it never
                pushes the links around (mobile search lives in the menu) */}
            {/* Desktop Search */}
<form
  ref={formRef}
  onSubmit={handleSearch}
  onMouseEnter={() => setSearchOpen(true)}
  onMouseLeave={() => {
    if (!query) {
      setSearchOpen(false);
    }
  }}
  className="relative hidden items-center xl:flex"
>
  <input
    ref={inputRef}
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    onBlur={() => !query && setSearchOpen(false)}
    placeholder="Search fragrances..."
    aria-label="Search fragrances"
    tabIndex={searchOpen ? 0 : -1}
    className={`
      absolute right-9 top-1/2 -translate-y-1/2
      bg-transparent
      rounded-none
      border-0 border-b
      px-0 py-2
      text-sm text-ivory
      outline-none
      shadow-none
      ring-0 focus:ring-0
      placeholder:text-ivory/50
      transition-all duration-500 ease-out
      ${
        searchOpen
          ? "w-52 border-gold/60 opacity-100"
          : "pointer-events-none w-0 border-transparent opacity-0"
      }
    `}
  />

  <button
    type={searchOpen && query ? "submit" : "button"}
    onClick={() => !query && setSearchOpen(true)}
    aria-label="Search"
    className="relative z-10 bg-transparent border-none
               outline-none transition-colors duration-300
               hover:text-gold"
  >
    <Search size={22} strokeWidth={1.5} />
  </button>
</form>

            <Link
              href="/account"
              aria-label="Account"
              className="hidden transition hover:text-gold xl:block"
            >
              <User size={22} strokeWidth={1.5} />
            </Link>

            <Link
              href="/cart"
              aria-label="Cart"
              className="relative transition hover:text-gold"
            >
              <ShoppingBag size={22} strokeWidth={1.5} />
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-medium text-black">
                0
              </span>
            </Link>

            {/* Mobile toggle: two gold lines that cross into an X */}
            <button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="relative -mr-2 h-10 w-10 text-gold xl:hidden"
            >
              <span
                className={`absolute left-2.5 h-px bg-current transition-all duration-500 ${
                  mobileOpen ? "top-5 w-5 rotate-45" : "top-[15px] w-5"
                }`}
              />
              <span
                className={`absolute right-2.5 h-px bg-current transition-all duration-500 ${
                  mobileOpen ? "top-5 w-5 -rotate-45" : "top-[24px] w-3"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu (outside <header> so the header's blur can't trap it) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            variants={drawer}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-0 z-40 overflow-y-auto bg-black xl:hidden"
          >
            {/* soft gold light from the top right, like the hero photography */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(201,162,75,0.22),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(201,162,75,0.12),transparent_50%)]"
            />

            <motion.div
              variants={list}
              initial="hidden"
              animate="show"
              className="relative flex min-h-full flex-col px-7 pb-8 pt-28"
            >
              {/* Search */}
              <motion.form
                variants={item}
                onSubmit={handleMobileSearch}
                className="flex items-center gap-3 border-b border-gold/40 pb-3 focus-within:border-gold"
              >
                <Search size={20} strokeWidth={1.4} className="shrink-0 text-gold" />
                <input
                  value={mobileQuery}
                  onChange={(e) => setMobileQuery(e.target.value)}
                  placeholder="Search fragrances"
                  aria-label="Search fragrances"
                  className="w-full bg-transparent text-base text-ivory outline-none placeholder:text-ivory/50"
                />
              </motion.form>

              {/* Links */}
              <ul className="mt-6">
                {links.map((l) => {
                  const active = isActive(l.href);
                  const open = expanded === l.label;
                  return (
                    <motion.li
                      key={l.label}
                      variants={item}
                      className="border-b border-gold/15"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={l.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`font-display flex flex-1 items-center gap-3 py-4 text-[34px] leading-none transition-colors ${
                            active ? "text-gold-gradient" : "text-ivory"
                          }`}
                        >
                          {active && <span className="h-px w-6 bg-gold" />}
                          {l.label}
                        </Link>

                        {l.children && (
                          <button
                            onClick={() => setExpanded(open ? null : l.label)}
                            aria-expanded={open}
                            aria-label={`${open ? "Hide" : "Show"} ${l.label} menu`}
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold transition hover:bg-gold/10"
                          >
                            <ChevronDown
                              size={18}
                              strokeWidth={1.5}
                              className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                            />
                          </button>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {l.children && open && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="mb-4 ml-1 space-y-1 border-l border-gold/30 pl-5">
                              {l.children.map((c) => (
                                <li key={c.href}>
                                  <Link
                                    href={c.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-2 text-[15px] text-ivory/75 transition hover:text-gold"
                                  >
                                    {c.label}
                                  </Link>
                                </li>
                              ))}
                            </div>
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Footer actions */}
              <motion.div variants={item} className="mt-auto pt-10">
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/account"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-full border border-gold/60 py-3 text-sm text-ivory transition hover:bg-gold hover:text-black"
                  >
                    <User size={18} strokeWidth={1.5} />
                    Account
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-soft to-gold py-3 text-sm font-medium text-black"
                  >
                    <ShoppingBag size={18} strokeWidth={1.5} />
                    Cart
                  </Link>
                </div>
                <p className="font-display mt-8 text-center text-base italic text-gold-soft">
                  Essence of Timeless Elegance
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}