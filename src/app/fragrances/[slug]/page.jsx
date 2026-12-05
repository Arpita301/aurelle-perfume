import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Star } from "lucide-react";
import ProductActions from "@/components/shop/ProductActions";
import ProductCard from "@/components/shop/ProductCard";
import AnimatedText from "@/components/ui/AnimatedText";
import { GENDER_LABEL, formatPrice, formatReviews, getProduct, products } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  return { title: p ? `${p.name} | AURELLE` : "Fragrance not found | AURELLE" };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const discount = p.mrp ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
  const related = products
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => Number(b.gender === p.gender) - Number(a.gender === p.gender))
    .slice(0, 4);

  return (
    <main className="bg-bg">
      <section className="mx-auto max-w-[1500px] px-6 pb-20 pt-32 md:px-12">
        <Link
          href="/fragrances"
          className="inline-flex items-center gap-1 font-body text-sm text-muted transition hover:text-gold"
        >
          <ChevronLeft size={16} /> All Fragrances
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-gold/20 bg-gradient-to-b from-[#1a1710] to-bg">
            <Image
              src={p.image}
              alt={p.name}
              fill
              priority
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
            {p.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-gold-soft to-gold px-4 py-1.5 font-body text-xs font-medium text-black">
                {p.badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <AnimatedText
              as="p"
              by="char"
              stagger={22}
              text={`${GENDER_LABEL[p.gender]} · ${p.collection.replace("-", " ")}`}
              className="font-body text-xs tracking-[0.4em] text-gold uppercase"
            />

            <AnimatedText
              as="h1"
              delay={150}
              text={p.name}
              className="mt-4 font-display text-5xl md:text-7xl"
              wordClassName="text-gold-gradient"
            />

            <AnimatedText
              as="p"
              delay={500}
              stagger={60}
              text={p.tagline}
              className="mt-3 font-display text-2xl italic text-ivory/85"
            />

            <div className="mt-5 flex items-center gap-2 font-body text-sm text-ivory/80">
              <span className="flex" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={15}
                    className={n <= Math.round(p.rating) ? "fill-gold text-gold" : "text-gold/30"}
                  />
                ))}
              </span>
              {p.rating} · {formatReviews(p.reviews)} reviews
            </div>

            <p className="mt-6 flex items-baseline gap-3 font-display text-4xl text-gold-soft">
              {formatPrice(p.price)}
              {p.mrp && (
                <>
                  <span className="font-body text-sm text-muted line-through">{formatPrice(p.mrp)}</span>
                  <span className="font-body text-sm text-gold">{discount}% off</span>
                </>
              )}
            </p>

            <AnimatedText
              as="p"
              delay={800}
              stagger={25}
              text={p.description}
              className="mt-6 max-w-xl font-body text-base leading-relaxed text-ivory/75"
            />

            {/* Notes */}
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
              {[
                ["Top Notes", p.notes.top],
                ["Heart Notes", p.notes.heart],
                ["Base Notes", p.notes.base],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-gold/20 bg-surface p-4">
                  <p className="font-body text-[11px] tracking-[0.2em] text-gold uppercase">{label}</p>
                  <p className="mt-2 font-body text-sm text-ivory/85">{value}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 font-body text-sm text-muted">
              {p.size} · {p.concentration}
            </p>

            <ProductActions product={p} />
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="mx-auto max-w-[1500px] px-6 pb-28 md:px-12">
        <AnimatedText
          as="h2"
          text="You May Also Love"
          className="text-center font-display text-4xl text-gold-soft"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r, i) => (
            <ProductCard key={r.id} product={r} index={i} />
          ))}
        </div>
      </section>
    </main>
  );
}