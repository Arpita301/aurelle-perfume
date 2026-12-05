import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gem, Leaf, Heart, Star } from "lucide-react";
import AnimatedText from "@/components/ui/AnimatedText";
import Reveal from "@/components/ui/Reveal";

export const metadata = {
  title: "Our Story",
  description:
    "More than low stock fragrance, it's a story of passion, artistry and you. Discover the story behind AURELLE.",
};

const values = [
  { icon: Gem, label: "Timeless Quality" },
  { icon: Leaf, label: "Sustainable Beauty" },
  { icon: Heart, label: "Emotional Connection" },
  { icon: Star, label: "Uncompromising Luxury" },
];

function Eyebrow({ children, className = "" }) {
  return (
    <div className={`mb-4 flex items-center gap-4 sm:mb-5 ${className}`}>
      <span className="h-px w-10 bg-gold sm:w-14" />
      <span className="text-[10px] uppercase tracking-[0.35em] text-gold sm:text-[11px] sm:tracking-[0.4em]">
        {children}
      </span>
    </div>
  );
}

function OutlineButton({ href, children }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 rounded-full border border-gold/60 px-6 py-3 text-sm tracking-wide text-gold transition duration-300 hover:bg-gold hover:text-black hover:shadow-[0_0_30px_rgba(201,162,75,0.35)] active:bg-gold active:text-black"
    >
      {children}
      <ArrowRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>
  );
}

export default function StoryPage() {
  return (
    <main className="overflow-x-hidden bg-bg text-ivory">
      {/* ───────── 1. HERO ───────── */}
      <section className="relative isolate overflow-hidden">
        <div className="relative flex min-h-[640px] flex-col justify-end px-5 pb-14 pt-32 sm:min-h-[720px] sm:px-10 lg:min-h-[78svh] lg:justify-center lg:px-[max(4rem,calc((100vw-1300px)/2))] lg:pb-0 lg:pt-24">
          {/* image + overlays */}
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/story-hero.png"
              alt="Aurelle perfume bottle with a golden silk ribbon and white lily"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[68%_top] lg:object-[70%_center]"
            />
            {/* mobile: fade up from the bottom so the text sits on solid dark;
                desktop: fade in from the left */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg from-15% via-bg/75 via-50% to-transparent lg:bg-gradient-to-r lg:from-bg lg:via-bg/40 lg:to-transparent" />
            <div className="absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-bg to-transparent lg:block" />
            <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/80 to-transparent" />
          </div>

          <Eyebrow>Our Story</Eyebrow>
          <h1 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[1.02] tracking-tight">
            <AnimatedText
              as="span"
              text="A Journey of"
              className="block"
              wordClassName="text-gold-gradient"
              delay={200}
            />
            <AnimatedText
              as="span"
              text="Timeless Elegance"
              className="block"
              wordClassName="text-gold-gradient"
              delay={500}
            />
          </h1>
          <AnimatedText
            as="p"
            text="More than a fragrance — it's a story of passion, artistry and you."
            className="mt-5 max-w-[19rem] font-display text-lg italic leading-snug text-ivory/90 sm:mt-6 sm:max-w-sm sm:text-2xl"
            delay={900}
            stagger={50}
          />
        </div>
      </section>

      {/* ───────── 2. OUR BEGINNING ───────── */}
      <section id="beginning" className="relative">
        <div className="grid items-center lg:grid-cols-2">
          {/* image: arched window on mobile, quarter-arch on desktop */}
          <Reveal className="relative h-[440px] w-full sm:h-[500px] lg:h-[520px]">
            <div className="absolute inset-x-5 inset-y-0 overflow-hidden rounded-t-[200px] border border-b-0 border-gold/40 sm:inset-x-10 lg:inset-x-0 lg:rounded-t-none lg:rounded-tr-[260px] lg:border-l-0">
              <Image
                src="/images/our-beginning-storefront.png"
                alt="The Aurelle boutique glowing at dusk"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-bg/20" />
            </div>
          </Reveal>

          <Reveal
            delay={0.15}
            className="px-5 py-12 sm:px-10 lg:max-w-[640px] lg:px-16 lg:py-0"
          >
            <Eyebrow>Our Beginning</Eyebrow>
            <h2 className="font-display text-3xl text-gold-gradient sm:text-4xl lg:text-[2.6rem]">
              A Dream Born in Elegance
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ivory/80 sm:mt-5">
              AURELLE was founded with a simple yet profound belief — that
              fragrance is more than a scent, it&apos;s an emotion. Our journey
              began with a passion for luxury, a love for timeless beauty, and a
              desire to create perfumes that inspire confidence, evoke memories
              and define sophistication.
            </p>
            <div className="mt-7 sm:mt-8">
              <OutlineButton href="/journal">Discover Our Heritage</OutlineButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── 3. CRAFTSMANSHIP ───────── */}
      <section className="relative isolate overflow-hidden border-y border-gold/10">
        {/* mobile: text first, image stacked below; desktop: image on the right */}
        <div className="flex flex-col lg:block">
          <Reveal className="relative z-10 px-5 pb-8 pt-14 sm:px-10 lg:max-w-[640px] lg:px-16 lg:py-24 lg:pl-[max(4rem,calc((100vw-1300px)/2))]">
            <Eyebrow>Our Craftsmanship</Eyebrow>
            <h2 className="font-display text-3xl text-gold-gradient sm:text-4xl lg:text-[2.6rem]">
              Artistry in Every Drop
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory/80 sm:mt-5">
              From the finest ingredients to masterful blends, each AURELLE
              fragrance is crafted by world-class perfume artisans. We combine
              tradition with innovation to create scents that linger, leaving
              an unforgettable mark.
            </p>
            <div className="mt-7 sm:mt-8">
              <OutlineButton href="/fragrances">Explore Our Craft</OutlineButton>
            </div>
          </Reveal>

          <div className="relative h-[320px] w-full sm:h-[420px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[62%]">
            <Image
              src="/images/our-craftsmanship.png"
              alt="A gloved hand adding a drop of fragrance oil to a crystal bottle"
              fill
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="object-cover object-[70%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg/20 to-transparent lg:bg-gradient-to-r lg:from-bg lg:via-bg/30 lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* ───────── 4. VALUES ───────── */}
      <section className="px-5 py-14 sm:px-10 lg:py-20">
        <Reveal className="mx-auto max-w-5xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-8 bg-gold/70 sm:w-10" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-gold sm:text-[11px] sm:tracking-[0.4em]">
              Our Values
            </span>
            <span className="h-px w-8 bg-gold/70 sm:w-10" />
          </div>
          <h2 className="font-display text-3xl text-gold-gradient sm:text-4xl lg:text-[2.6rem]">
            What Drives Us
          </h2>

          <ul className="mt-10 grid grid-cols-2 gap-y-10 lg:mt-12 lg:grid-cols-4 lg:gap-y-0">
            {values.map(({ icon: Icon, label }, i) => (
              <li
                key={label}
                className={`flex flex-col items-center gap-4 border-gold/25 px-3 sm:px-4 ${
                  i % 2 === 1 ? "border-l" : i !== 0 ? "lg:border-l" : ""
                }`}
              >
                <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/70 text-gold transition duration-300 hover:bg-gold/10 hover:shadow-[0_0_30px_rgba(201,162,75,0.25)] sm:h-20 sm:w-20">
                  <Icon size={28} strokeWidth={1.2} />
                </span>
                <span className="max-w-[8.5rem] text-sm leading-snug text-ivory/90">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ───────── 5. CLOSING CTA ───────── */}
      <section className="relative isolate overflow-hidden border-t border-gold/30">
        <Image
          src="/images/story-cta.png"
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover object-[35%_center] sm:object-center"
          aria-hidden
        />
        <div className="absolute inset-0 -z-10 bg-black/55 sm:bg-black/45" />

        <Reveal className="mx-auto flex max-w-2xl flex-col items-center px-5 py-16 text-center sm:py-24">
          <span className="font-display text-base uppercase tracking-[0.4em] text-gold sm:text-lg sm:tracking-[0.45em]">
            Aurelle
          </span>
          <h2 className="mt-2 font-display text-[clamp(1.9rem,8vw,3rem)] leading-tight text-gold-gradient">
            More Than a Fragrance
          </h2>
          <p className="mt-3 font-display text-lg italic text-ivory/90 sm:text-xl">
            A lifestyle of elegance, crafted for you.
          </p>
          <Link
            href="/collections"
            className="group mt-7 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-gold to-gold-soft px-7 py-3 text-sm font-medium tracking-wide text-black transition duration-300 hover:shadow-[0_0_35px_rgba(230,207,143,0.5)] sm:mt-8"
          >
            Explore Our Collections
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}