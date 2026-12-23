import { Eyebrow } from "./Eyebrow";
import { MoreFeatureGlyph } from "./Icons";
import { Tag } from "./Tag";
import {
  moreFeatureGroups,
  moreFeaturesSection,
  type MoreFeatureGroup,
} from "@/content/landing";

function MoreFeatureGroupBlock({ group }: { group: MoreFeatureGroup }) {
  return (
    <div className={`mgroup mgroup-${group.icon}`}>
      <div className="ghead">
        <span className="gicon" aria-hidden="true">
          <MoreFeatureGlyph name={group.icon} />
        </span>
        <h3>{group.title}</h3>
        {group.tag ? <Tag>{group.tag}</Tag> : null}
      </div>
      <ul>
        {group.items.map((item) => (
          <li key={item.text}>
            <span className="dot" aria-hidden="true" />
            <span className="lt">
              {item.text}
              {item.tag ? <Tag>{item.tag}</Tag> : null}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MoreFeatures() {
  return (
    <div className="more" id="more-features">
      <div className="mhead">
        <Eyebrow>{moreFeaturesSection.eyebrow}</Eyebrow>
        <h2>{moreFeaturesSection.heading}</h2>
        <p className="sub">{moreFeaturesSection.sub}</p>
      </div>
      <div className="mpanel">
        <div className="mcols">
          {moreFeatureGroups.map((group) => (
            <MoreFeatureGroupBlock key={group.title} group={group} />
          ))}
        </div>
        <div className="fmts">
          <span className="flabel">{moreFeaturesSection.formatsLabel}</span>
          <div className="flist">
            {moreFeaturesSection.formats.map((fmt) => (
              <span key={fmt} className="fmt">
                {fmt}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
