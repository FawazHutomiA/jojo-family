import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Gallery } from "../components/Gallery";
import { Footer } from "../components/Footer";

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Gallery />
      <Footer />
    </>
  );
}
