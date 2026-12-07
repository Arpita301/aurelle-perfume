"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function FilterTabs({ tabs, activeKey }) {
  const navRef = useRef(null);

  useEffect(() => {
    const nav = navRef.current;
    const el = nav?.querySelector('[aria-current="page"]');
    if (!nav || !el) return;
    nav.scrollTo({
      left: el.offsetLeft - (nav.clientWidth - el.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [activeKey]);

  return (
    <nav
      ref={navRef}
      aria-label="Filter fragrances"
      className="relative flex snap-x items-center gap-3 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-auto md:w-fit md:gap-5 md:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {tabs.map((t, i) => (
        <div key={t.key} className="flex shrink-0 snap-center items-center gap-3 md:gap-5">
          <Link
            href={t.href}
            scroll={false}
            aria-current={t.key === activeKey ? "page" : undefined}
            className={`rounded-full px-5 py-2.5 font-body text-[13px] whitespace-nowrap transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft md:px-6 md:text-sm ${
              t.key === activeKey
                ? "bg-gradient-to-r from-gold-soft to-gold font-medium text-black"
                : "border border-gold/50 bg-black/40 text-ivory backdrop-blur-sm hover:border-gold hover:text-gold"
            }`}
          >
            {t.label}
          </Link>
          {i < tabs.length - 1 && <span className="hidden h-6 w-px bg-line md:block" />}
        </div>
      ))}
    </nav>
  );
}