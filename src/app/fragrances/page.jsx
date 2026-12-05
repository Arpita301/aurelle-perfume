import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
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
    <main className="bg-bg">
      {/* Hero with video background */}
      <section className="relative isolate flex min-h-[75vh] items-center overflow-hidden">
        <video
          className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-center lg:w-[62%] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_40%)]"
          src="/videos/Fragnance-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        {/* readability overlays */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/40 to-transparent lg:hidden" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-transparent to-bg" />

        <div className="mx-auto w-full max-w-[1500px] px-6 pb-28 pt-36 md:px-12">
          <div className="flex items-center gap-5">
            <span className="h-px w-12 bg-gold" />
            <AnimatedText
              as="p"
              by="char"
              stagger={30}
              text="Our Fragrances"
              className="font-body text-xs tracking-[0.5em] text-gold uppercase"
            />
          </div>

          {/* key replays the animation when the filter tab changes */}
          <AnimatedText
            key={active.key}
            as="h1"
            delay={200}
            text={active.key === "all" ? "All Fragrances" : active.label}
            className="mt-6 font-display text-6xl leading-[1.05] md:text-8xl"
            wordClassName="text-gold-gradient"
          />

          <AnimatedText
            as="p"
            delay={700}
            stagger={60}
            text="Discover a world of timeless elegance in every bottle."
            className="mt-6 max-w-md font-display text-2xl italic leading-snug text-ivory/90"
          />

          <Link
            href="#collection"
            className="group mt-10 inline-flex items-center gap-3 rounded-full border border-gold px-8 py-3 font-body text-sm text-ivory transition duration-300 hover:bg-gold hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft"
          >
            Explore Collection
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Filter tabs */}
      <div className="relative z-10 -mt-10 px-6">
        <nav
          aria-label="Filter fragrances"
          className="mx-auto flex max-w-fit items-center gap-3 overflow-x-auto pb-2 md:gap-5"
        >
          {TABS.map((t, i) => (
            <div key={t.key} className="flex shrink-0 items-center gap-3 md:gap-5">
              <Link
                href={t.href}
                scroll={false}
                aria-current={t.key === active.key ? "page" : undefined}
                className={`rounded-full px-6 py-2.5 font-body text-sm whitespace-nowrap transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft ${
                  t.key === active.key
                    ? "bg-gradient-to-r from-gold-soft to-gold font-medium text-black"
                    : "border border-gold/50 bg-black/40 text-ivory backdrop-blur-sm hover:border-gold hover:text-gold"
                }`}
              >
                {t.label}
              </Link>
              {i < TABS.length - 1 && <span className="hidden h-6 w-px bg-line md:block" />}
            </div>
          ))}
        </nav>
      </div>

      {/* Grid */}
      <section id="collection" className="mx-auto max-w-[1500px] scroll-mt-28 px-6 pb-28 pt-14 md:px-12">
        <p className="mb-8 text-center font-body text-sm text-muted">
          {q ? <>Results for “{q}” · </> : null}
          {list.length} {list.length === 1 ? "fragrance" : "fragrances"}
        </p>

        {list.length > 0 ? (
          <div
            key={`${active.key}-${term}`}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="font-display text-3xl text-gold-soft">No fragrances found</p>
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