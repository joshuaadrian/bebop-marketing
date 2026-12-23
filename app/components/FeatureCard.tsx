import { FeatureGlyph } from "./Icons";
import { Tag } from "./Tag";
import type { Feature } from "@/content/landing";

export function FeatureCard({ feature }: { feature: Feature }) {
  const wide = Boolean(feature.art);
  return (
    <article className={wide ? "fcard wide" : "fcard"}>
      {feature.art ? (
        <div className="fart">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={feature.art.src} alt={feature.art.alt} width={1024} height={1024} loading="lazy" />
        </div>
      ) : null}
      <div className="ftext">
        <div className="ficon">
          <FeatureGlyph name={feature.icon} />
        </div>
        <h3>{feature.title}</h3>
        <p>{feature.body}</p>
        {feature.tags ? (
          <div className="tags">
            {feature.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
