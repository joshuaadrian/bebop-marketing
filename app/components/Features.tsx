import { Eyebrow } from "./Eyebrow";
import { FeatureCard } from "./FeatureCard";
import { MoreFeatures } from "./MoreFeatures";
import { features, featuresSection } from "@/content/landing";

export function Features() {
  return (
    <section id="features" className="sec">
      <div className="container">
        <div className="shead">
          <Eyebrow>{featuresSection.eyebrow}</Eyebrow>
          <h2>{featuresSection.heading}</h2>
          <p className="sub">{featuresSection.sub}</p>
        </div>
        <div className="fgrid">
          {features.map((f) => (
            <FeatureCard key={f.title} feature={f} />
          ))}
        </div>
        <MoreFeatures />
      </div>
    </section>
  );
}
