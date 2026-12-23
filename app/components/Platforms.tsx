import { Eyebrow } from "./Eyebrow";
import { PlatformCard } from "./PlatformCard";
import { platforms, platformsSection } from "@/content/landing";

export function Platforms() {
  return (
    <section id="platforms" className="sec alt">
      <div className="container">
        <div className="shead">
          <Eyebrow>{platformsSection.eyebrow}</Eyebrow>
          <h2>{platformsSection.heading}</h2>
          <p className="sub">{platformsSection.sub}</p>
        </div>
        <div className="pgrid">
          {platforms.map((p) => (
            <PlatformCard key={p.name} platform={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
