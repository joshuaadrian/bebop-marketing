"use client";

import { useEffect, useState } from "react";
import { Brand } from "./Brand";
import { Button } from "./Button";
import { AppleIcon, CloseIcon, MenuIcon } from "./Icons";
import { appStoreIsPlaceholder, appStoreUrl, nav } from "@/content/landing";

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const placeholder = appStoreIsPlaceholder ? "App Store link" : undefined;

  return (
    <header className={open ? "nav is-open" : "nav"}>
      <div className="container nav-inner">
        <Brand />
        <nav className="nav-links" aria-label="Main">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <span className="nav-spacer" />
        <Button href={appStoreUrl} placeholder={placeholder} className="nav-cta" icon={<AppleIcon size={17} />}>
          {nav.cta}
        </Button>
        <button
          type="button"
          className="nav-menu-button"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon />
          <CloseIcon />
        </button>
      </div>
      <nav id="nav-menu" className="nav-panel" aria-label="Menu" hidden={!open}>
        <div className="container nav-panel-inner">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <Button href={appStoreUrl} placeholder={placeholder} icon={<AppleIcon size={17} />}>
            {nav.cta}
          </Button>
        </div>
      </nav>
    </header>
  );
}
