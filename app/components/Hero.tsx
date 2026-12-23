import { Button } from "./Button";
import { Eyebrow } from "./Eyebrow";
import { AppleIcon } from "./Icons";
import { appStoreIsPlaceholder, appStoreUrl, appPrice, appVersion, hero } from "@/content/landing";

export function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container">
        <div className="hero-copy">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1>
            {hero.titleLines[0]}
            <br />
            {hero.titleLines[1]}
          </h1>
          <p className="lead">{hero.lead}</p>
          <div className="hero-ctas">
            <Button
              href={appStoreUrl}
              size="lg"
              icon={<AppleIcon size={20} />}
              placeholder={appStoreIsPlaceholder ? "App Store link" : undefined}
            >
              {hero.primary}
            </Button>
            <Button href={hero.secondary.href} variant="secondary" size="lg">
              {hero.secondary.label}
            </Button>
          </div>
          <p className="price"><span className="price-amount">{appPrice.amount}</span><span className="price-currency">{appPrice.currency}</span></p>
          <p className="hero-meta version-meta">{appVersion}</p>
          <p className="hero-meta hero-meta-sub">{hero.meta}</p>
        </div>
        <div className="hero-shot">
          <div className="macwin">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hero.shot.src} alt={hero.shot.alt} width={hero.shot.width} height={hero.shot.height} fetchPriority="high" />
          </div>
        </div>
      </div>
    </section>
  );
}
