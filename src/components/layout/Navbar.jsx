"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Search, User, ShoppingBag, Menu, X } from "lucide-react";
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

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const inputRef = useRef(null);
  const formRef = useRef(null);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // focus the input when the search box opens
  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  // close search on Escape or outside click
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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-500 ${
        scrolled || mobileOpen
          ? "bg-black/80 backdrop-blur-md border-gold/30"
          : "bg-transparent border-gold/20"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-6 md:px-12">
        {/* Logo */}
        <Link
          href="/"
          className="font-display text-3xl tracking-[0.25em] text-gold-gradient"
        >
          AURELLE
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-10 lg:flex">
          {links.map((l) => {
            const active = isActive(l.href);
            return (
              <li key={l.label} className="group relative">
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-1 py-7 text-[15px] transition-colors group-hover:text-gold ${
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
        <div className="flex items-center gap-5 text-ivory md:gap-6">
          {/* Search: opens on hover (click works on touch) */}
          <form
            ref={formRef}
            onSubmit={handleSearch}
            onMouseEnter={() => setSearchOpen(true)}
            onMouseLeave={() => {
              if (!query && document.activeElement !== inputRef.current)
                setSearchOpen(false);
            }}
            className="flex items-center"
          >
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onBlur={() => !query && setSearchOpen(false)}
              placeholder="Search fragrances..."
              aria-label="Search fragrances"
              className={`bg-transparent text-sm text-ivory placeholder:text-muted outline-none transition-all duration-500 ${
                searchOpen
                  ? "mr-3 w-40 border-b border-gold/60 pb-1 opacity-100 md:w-56"
                  : "w-0 opacity-0"
              }`}
            />
            <button
              type={searchOpen && query ? "submit" : "button"}
              onClick={() => !query && setSearchOpen((v) => !v)}
              aria-label="Search"
              className="transition hover:text-gold"
            >
              <Search size={22} strokeWidth={1.5} />
            </button>
          </form>

          <Link
            href="/account"
            aria-label="Account"
            className="transition hover:text-gold"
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

          {/* Mobile toggle */}
          <button
            aria-label="Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="transition hover:text-gold lg:hidden"
          >
            {mobileOpen ? (
              <X size={24} strokeWidth={1.5} />
            ) : (
              <Menu size={24} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-gold/20 bg-black/90 transition-all duration-500 lg:hidden ${
          mobileOpen ? "max-h-[80vh] overflow-y-auto border-t" : "max-h-0"
        }`}
      >
        <ul className="px-6 py-4">
          {links.map((l) => (
            <li key={l.label} className="border-b border-gold/10 py-3">
              <Link
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className={`block text-base ${isActive(l.href) ? "text-gold" : "text-ivory"}`}
              >
                {l.label}
              </Link>
              {l.children && (
                <ul className="mt-2 space-y-2 pl-4">
                  {l.children.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-sm text-muted hover:text-gold"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}