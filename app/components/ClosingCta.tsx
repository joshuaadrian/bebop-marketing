import { Button } from "./Button";
import { AppleIcon } from "./Icons";
import { Mark } from "./Brand";
import { appStoreIsPlaceholder, appStoreUrl, appPrice, appVersion, closingCta } from "@/content/landing";

export function ClosingCta() {
  return (
    <section id="get" className="cta">
      <div className="container">
        <div className="ctabox">
          <div className="cglow" aria-hidden="true" />
          <div className="cbadge">
            <Mark />
          </div>
          <h2>{closingCta.heading}</h2>
          <p>{closingCta.body}</p>
          <Button
            href={appStoreUrl}
            size="lg"
            icon={<AppleIcon size={20} />}
            placeholder={appStoreIsPlaceholder ? "App Store link" : undefined}
          >
            {closingCta.cta}
          </Button>
          <p className="price cta-price"><span className="price-amount">{appPrice.amount}</span><span className="price-currency">{appPrice.currency}</span></p>
          <p className="hero-meta version-meta">{appVersion}</p>
        </div>
      </div>
    </section>
  );
}
