import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import FilterTabs from "@/components/shop/FilterTabs";
import AnimatedText from "@/components/ui/AnimatedText";
import { products } from "@/data/products";

export const metadata = { title: "All Fragrances | AURELLE" };

const TABS = [
  { key: "all", label: "All Fragrances", href: "/fragrances" },
  { key: "women", label: "Women's Perfumes", href: "/fragrances?for=women" },
  { key: "men", label: "Men's Perfumes", href: "/fragrances?for=men" },
  { key: "unisex", label: "Unisex Fragrances", href: "/fragrances?for=unisex" },
];

export default async function FragrancesPage({ searchParams }) {
  const params = await searchParams;
  const filter = typeof params.for === "string" ? params.for : "all";
  const q = typeof params.q === "string" ? params.q.trim() : "";

  const active = TABS.find((t) => t.key === filter) ?? TABS[0];
  const term = q.toLowerCase();

  const list = products.filter((p) => {
    const matchesTab = active.key === "all" || p.gender === active.key;
    const matchesQuery =
      !term ||
      [p.name, p.tagline, ...Object.values(p.notes)].join(" ").toLowerCase().includes(term);
    return matchesTab && matchesQuery;
  });

  return (
    <main className="overflow-x-hidden bg-bg">
      {/* Hero with video background */}
      <section className="relative isolate flex min-h-[70svh] items-center overflow-hidden sm:min-h-[75vh]">
        <video
          className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[65%_center] sm:object-center lg:w-[62%] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_40%)]"
          src="/videos/Fragnance-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/55 to-black/25 sm:from-black/85 sm:via-black/40 sm:to-transparent lg:hidden" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-transparent to-bg" />

        <div className="mx-auto w-full max-w-[1500px] px-5 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-32 md:px-12 md:pb-28 md:pt-36">
          <div className="flex items-center gap-3 sm:gap-5">
            <span className="h-px w-10 bg-gold sm:w-12" />
            <AnimatedText
              as="p"
              by="char"
              stagger={30}
              text="Our Fragrances"
              className="font-body text-[11px] tracking-[0.35em] text-gold uppercase sm:text-xs sm:tracking-[0.5em]"
            />
          </div>

          <AnimatedText
            key={active.key}
            as="h1"
            delay={200}
            text={active.key === "all" ? "All Fragrances" : active.label}
            className="mt-5 font-display text-5xl leading-[1.05] sm:mt-6 sm:text-6xl md:text-8xl"
            wordClassName="text-gold-gradient"
          />

          <AnimatedText
            as="p"
            delay={700}
            stagger={60}
            text="Discover a world of timeless elegance in every bottle."
            className="mt-5 max-w-[17rem] font-display text-xl italic leading-snug text-ivory/90 sm:mt-6 sm:max-w-md sm:text-2xl"
          />

          <Link
            href="#collection"
            className="group mt-8 inline-flex items-center gap-3 rounded-full border border-gold px-7 py-3 font-body text-sm text-ivory transition duration-300 hover:bg-gold hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft sm:mt-10 sm:px-8"
          >
            Explore Collection
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Filter tabs */}
      <div className="relative z-10 -mt-8 md:-mt-10">
        <FilterTabs tabs={TABS} activeKey={active.key} />
      </div>

      {/* Grid */}
      <section
        id="collection"
        className="mx-auto max-w-[1500px] scroll-mt-24 px-5 pb-20 pt-10 sm:px-6 sm:pb-28 sm:pt-14 md:px-12"
      >
        <p className="mb-6 text-center font-body text-sm text-muted sm:mb-8">
          {q ? <>Results for “{q}” · </> : null}
          {list.length} {list.length === 1 ? "fragrance" : "fragrances"}
        </p>

        {list.length > 0 ? (
          <div
            key={`${active.key}-${term}`}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
          >
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center sm:py-24">
            <p className="font-display text-2xl text-gold-soft sm:text-3xl">No fragrances found</p>
            <p className="mt-2 font-body text-sm text-muted">Try a different search or filter.</p>
            <Link
              href="/fragrances"
              className="mt-6 inline-block rounded-full border border-gold px-6 py-2 font-body text-sm text-gold transition hover:bg-gold hover:text-black"
            >
              View all fragrances
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}