import type { Metadata } from "next";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="notfound">
        <div className="container">
          <p className="eyebrow">404</p>
          <h1>Page not found</h1>
          <p>That page doesn&apos;t exist. <a href="/">Go to the Bebop home page</a>.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
