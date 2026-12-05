import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import AnimatedText from "@/components/ui/AnimatedText";
import { collections } from "@/data/collections";

// pre-build one page per collection
export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

// Next.js 16: params is a Promise, so it must be awaited
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) return {};
  return {
    title: `${collection.title} | AURELLE`,
    description: collection.text,
  };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const collection = collections.find((c) => c.slug === slug);

  if (!collection) notFound();

  return (
    <main className="bg-bg">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-gold/15 pt-28">
        <div className="mx-auto grid max-w-[1500px] items-center gap-8 px-5 pb-14 sm:px-10 lg:min-h-[70svh] lg:grid-cols-2 lg:px-12">
          <div className="order-last lg:order-first">
            <Link
              href="/collections"
              className="mb-6 inline-flex items-center gap-2 text-sm text-ivory/70 transition hover:text-gold"
            >
              <ArrowLeft size={16} />
              All Collections
            </Link>

            <h1 className="font-display text-[clamp(2.6rem,7vw,5rem)] leading-[0.95]">
              <AnimatedText
                as="span"
                text={collection.title}
                className="block"
                wordClassName="text-gold-gradient"
                delay={200}
              />
            </h1>

            <AnimatedText
              as="p"
              text={collection.text}
              className="mt-6 max-w-md font-display text-xl italic text-ivory/90 sm:text-2xl"
              delay={600}
              stagger={50}
            />
          </div>

          <div className="relative h-[320px] w-full sm:h-[420px] lg:h-[460px]">
            <Image
              src={collection.image}
              alt={collection.title}
              fill
              priority
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* Products: add filtering by collection here once products.js has a collection field */}
      <section className="mx-auto max-w-[1500px] px-5 py-16 sm:px-10 lg:px-12">
        <AnimatedText
          as="h2"
          text="Fragrances in this collection"
          className="font-display text-3xl text-gold-soft sm:text-4xl"
        />
        <p className="mt-4 text-sm text-ivory/60">Products coming soon.</p>
      </section>
    </main>
  );
}