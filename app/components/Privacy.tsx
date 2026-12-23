import { Eyebrow } from "./Eyebrow";
import { privacyIntro, privacySections } from "@/content/landing";

export function Privacy() {
  return (
    <section id="privacy" className="sec info alt">
      <div className="container policy">
        <Eyebrow>Privacy</Eyebrow>
        <h2>Privacy Policy</h2>
        <p className="policy-intro">{privacyIntro}</p>
        {privacySections.map((s) => (
          <section key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </section>
        ))}
      </div>
    </section>
  );
}
