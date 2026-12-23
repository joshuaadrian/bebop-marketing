import { Eyebrow } from "./Eyebrow";
import { site, support } from "@/content/landing";

export function Support() {
  return (
    <section id="support" className="sec info">
      <div className="container">
        <div className="info-card">
          <Eyebrow>{support.eyebrow}</Eyebrow>
          <h2>{support.heading}</h2>
          <p className="info-lead">{support.body}</p>
          <p className="support-line">
            Email <a className="support-email" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
