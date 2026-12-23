import type { FeatureIcon, MoreFeatureIcon } from "@/content/landing";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function AppleIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8c-1.6 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.9zM14.2 5.6c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg className="icon-menu" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...stroke} strokeWidth={2}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg className="icon-close" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...stroke} strokeWidth={2}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function FeatureGlyph({ name }: { name: FeatureIcon }) {
  const p = { width: 24, height: 24, viewBox: "0 0 24 24", "aria-hidden": true, focusable: false, ...stroke } as const;
  switch (name) {
    case "sources":
      return <svg {...p}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>;
    case "browse":
      return (
        <svg {...p}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "discogs":
      return <svg {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="2.5" /></svg>;
    case "nowPlaying":
      return <svg {...p}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>;
    case "jam":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="2" />
          <path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4" />
          <path d="M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2" />
        </svg>
      );
    case "mp3":
      return (
        <svg {...p}>
          <rect x="7" y="3" width="10" height="18" rx="2" />
          <path d="M10 7h4" />
          <circle cx="12" cy="16" r="1.5" />
        </svg>
      );
    case "podcasts":
      return (
        <svg {...p}>
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
        </svg>
      );
    case "smart":
      return (
        <svg {...p}>
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
          <path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
        </svg>
      );
    case "mystery":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7" />
          <circle cx="12" cy="17" r=".6" fill="currentColor" />
        </svg>
      );
  }
}

export function PlatformGlyph({ kind }: { kind: "mac" | "phone" | "tablet" }) {
  const p = { width: 20, height: 20, viewBox: "0 0 24 24", "aria-hidden": true, focusable: false, ...stroke } as const;
  if (kind === "mac") return <svg {...p}><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M2 19h20" /></svg>;
  if (kind === "phone") return <svg {...p}><rect x="7" y="2.5" width="10" height="19" rx="2.2" /><path d="M11 18.5h2" /></svg>;
  return <svg {...p}><rect x="4.5" y="2.5" width="15" height="19" rx="2" /><path d="M11 18.8h2" /></svg>;
}

export function MoreFeatureGlyph({ name }: { name: MoreFeatureIcon }) {
  const p = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
    focusable: false,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "playback":
      return (
        <svg {...p}>
          <path d="M6 4v16M12 4v16M18 4v16" />
          <rect x="4" y="13" width="4" height="3" rx="1" fill="currentColor" />
          <rect x="10" y="7" width="4" height="3" rx="1" fill="currentColor" />
          <rect x="16" y="11" width="4" height="3" rx="1" fill="currentColor" />
        </svg>
      );
    case "library":
      return <svg {...p}><path d="M17 3a2.8 2.8 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5z" /></svg>;
    case "sharing":
      return (
        <svg {...p}>
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.7 2.7L21 8" />
          <path d="M21 3v5h-5" />
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.7-2.7L3 16" />
          <path d="M8 16H3v5" />
        </svg>
      );
    case "macHome":
      return (
        <svg {...p}>
          <path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <path d="M9 22V13h6v9" />
        </svg>
      );
    case "find":
      return (
        <svg {...p}>
          <circle cx="11" cy="11" r="7.5" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );
    case "macExtras":
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="12" rx="1.5" />
          <path d="M2 19h20" />
        </svg>
      );
    case "iosExtras":
      return (
        <svg {...p}>
          <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
          <path d="M11 18.5h2" />
        </svg>
      );
  }
}
