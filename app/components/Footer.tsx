import { Brand } from "./Brand";
import { footer } from "@/content/landing";

export function Footer() {
  return (
    <footer className="foot">
      <div className="container foot-inner">
        <Brand size="footer" />
        <div className="foot-links">
          {footer.links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </div>
        <div className="foot-copy">{footer.copyright}</div>
      </div>
    </footer>
  );
}
