import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Craft from "@/components/home/Craft";
import Creation from "@/components/home/Creation";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Craft />
      <Creation/>
      <Testimonials/>
    </>
  );
}