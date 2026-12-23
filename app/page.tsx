import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Platforms } from "./components/Platforms";
import { ClosingCta } from "./components/ClosingCta";
import { Support } from "./components/Support";
import { Privacy } from "./components/Privacy";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <Platforms />
        <ClosingCta />
        <Support />
        <Privacy />
      </main>
      <Footer />
    </>
  );
}
