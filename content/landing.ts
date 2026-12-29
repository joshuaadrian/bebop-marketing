// Landing page copy, from Bebop UX's marketing design (Figma "Bebop – UI Refresh", page "Marketing Site").
// Copy is verbatim from the design.

export const site = {
  name: "Bebop",
  url: "https://bebopmusicplayer.com",
  supportEmail: "support@bebopmusicplayer.com",
  title: "Bebop – All yours. No algorithm.",
  description:
    "Play your own library from local folders, iCloud Drive and Dropbox. No streaming service. No suggestions. Just the music you chose.",
};

// PLACEHOLDER: App Store link. Replace "#" with the real App Store URL when it exists.
export const appStoreUrl = "#";
export const appStoreIsPlaceholder = appStoreUrl === "#";

export const nav = {
  links: [
    { href: "/#features", label: "Features" },
    { href: "/#platforms", label: "Platforms" },
    // Added at Joshua's request (Dec 23): Privacy in the top nav and the mobile menu.
    { href: "/#privacy", label: "Privacy" },
  ],
  cta: "Download on the App Store",
};

/** Current app release; update when shipping a new build. */
export const appVersion = "VERSION 1.0.0";
export const appPrice = { amount: "$2.99", currency: "USD" };

export const hero = {
  eyebrow: "BEBOP · MAC, IPHONE & IPAD",
  titleLines: ["All yours.", "No algorithm."],
  lead: "Play your own library from local folders, iCloud\u00a0Drive and Dropbox. No streaming service. No suggestions. Just the music you chose.",
  primary: "Download on the App Store",
  secondary: { label: "See features", href: "#features" },
  meta: "MACOS 14+ · IOS & IPADOS 17+",
  shot: { src: "/screens/mac-home.webp", alt: "Bebop for Mac showing the Home library", width: 3104, height: 1904 },
};

export type FeatureIcon =
  | "sources" | "browse" | "discogs" | "nowPlaying" | "jam"
  | "mp3" | "podcasts" | "smart" | "mystery";

export type Feature = {
  title: string;
  body: string;
  icon: FeatureIcon;
  tags?: string[];
  art?: { src: string; alt: string };
};

export const featuresSection = {
  eyebrow: "FEATURES",
  heading: "Made for the music you own",
  sub: "Everything below is in Bebop today. Tags show where a feature is Mac‑only.",
};

export const features: Feature[] = [
  {
    title: "Your music, your sources",
    body: "Play from local folders, iCloud Drive and Dropbox, with Proton Drive on Mac. Files in the cloud download when you play them.",
    icon: "sources",
    tags: ["MAC", "IPHONE", "IPAD"],
  },
  {
    title: "Browse it your way",
    body: "Artists, albums, songs, playlists and folders, plus Labels on Mac for browsing by record label.",
    icon: "browse",
    tags: ["LABELS · MAC"],
  },
  {
    title: "Your Discogs collection",
    body: "Browse your Discogs collection, wantlist and items for sale, and see what’s already in your library.",
    icon: "discogs",
  },
  {
    title: "Full-screen Now Playing",
    body: "Lyrics, AirPlay, sleep timer, playback speed, shuffle and repeat, all one tap away.",
    icon: "nowPlaying",
  },
  {
    title: "Jam together",
    body: "Listen together on the same Wi‑Fi. A pairing code is on by default, so only people with the code can join.",
    icon: "jam",
  },
  {
    title: "Sync USB MP3 players",
    body: "Connect a USB MP3 player and sync songs from your library.",
    icon: "mp3",
    tags: ["MAC"],
  },
  {
    title: "Podcasts",
    body: "Subscribe to podcast RSS feeds, stream or download episodes, and pick up where you left off.",
    icon: "podcasts",
    tags: ["MAC"],
  },
  {
    title: "Smart playlists",
    body: "Favorites, Recently Played, Most Played, Recently Added and Duplicates, kept up to date for you.",
    icon: "smart",
  },
  {
    title: "Mystery Album",
    body: "Can’t decide? Mystery Album picks an album from your library at random and plays it.",
    icon: "mystery",
    tags: ["MAC"],
    art: { src: "/art/mystery-album.webp", alt: "Mystery Album artwork" },
  },
];

export type MoreFeatureIcon =
  | "playback"
  | "library"
  | "sharing"
  | "macHome"
  | "find"
  | "macExtras"
  | "iosExtras";

export type MoreFeatureItem = {
  text: string;
  tag?: string;
};

export type MoreFeatureGroup = {
  title: string;
  icon: MoreFeatureIcon;
  tag?: string;
  items: MoreFeatureItem[];
};

export const moreFeaturesSection = {
  eyebrow: "MORE FEATURES",
  heading: "And plenty more",
  sub: "Smaller tools that come with Bebop. Tags show where a feature is Mac‑only or iOS‑only.",
  formatsLabel: "FORMATS",
  formats: ["MP3", "M4A", "AAC", "WAV", "AIFF", "FLAC", "ALAC", "M4B", "CAF"],
};

/** Desktop columns: [Playback, Library], [Sharing, Mac Home], [Find, Mac extras, iOS extras]. */
export const moreFeatureGroups: MoreFeatureGroup[] = [
  {
    title: "Playback",
    icon: "playback",
    items: [
      { text: "10-band EQ with presets, a preamp and your own custom presets" },
      { text: "Gapless playback, with optional crossfade" },
      { text: "ReplayGain loudness normalization" },
      { text: "Word-by-word synced lyrics" },
      { text: "Resume where you left off" },
      { text: "Lock-screen and AirPods controls" },
    ],
  },
  {
    title: "Library & tagging",
    icon: "library",
    items: [
      { text: "Find Missing Info, filling in blanks from Discogs and MusicBrainz" },
      { text: "Fix tags from file names" },
      { text: "Rename files to the Bebop format" },
      { text: "Match label spellings", tag: "MAC" },
      { text: "WAV/AIFF conversion on import" },
      { text: "Write tags to MP3, FLAC and M4A files" },
    ],
  },
  {
    title: "Sharing & transfer",
    icon: "sharing",
    items: [
      { text: "Share playlists by @username, no email needed" },
      { text: "Import and export .bebopplaylist files" },
      { text: "Import and export M3U playlists" },
      { text: "Back up and transfer between Macs and iOS (.bebopbackup)" },
    ],
  },
  {
    title: "Mac Home",
    icon: "macHome",
    tag: "MAC",
    items: [
      { text: "Spin Something picks something from your library" },
      { text: "Favorite Labels \u201cGoodies\u201d mix" },
      { text: "Rediscover, a row of your least‑played artists" },
    ],
  },
  {
    title: "Find & personalize",
    icon: "find",
    items: [
      { text: "Search filters: year:, genre:, label:" },
      { text: "Themes and highlight colors" },
    ],
  },
  {
    title: "Mac extras",
    icon: "macExtras",
    tag: "MAC",
    items: [
      { text: "Burn a playlist to CD as a mixtape" },
      { text: "Bluetooth speaker menu" },
      { text: "Floating mini player" },
      { text: "Custom keyboard shortcuts" },
    ],
  },
  {
    title: "iPhone & iPad extras",
    icon: "iosExtras",
    tag: "IOS",
    items: [
      { text: "Home and lock-screen widgets" },
      { text: "Siri Shortcuts" },
    ],
  },
];

export type Platform = {
  name: string;
  tag: string;
  body: string;
  kind: "mac" | "phone" | "tablet";
  shot: { src: string; alt: string; width: number; height: number };
};

export const platformsSection = {
  eyebrow: "PLATFORMS",
  heading: "On your Mac, iPhone and iPad",
  sub: "The same library engine on every device, with AirPlay and Bluetooth output.",
};

export const platforms: Platform[] = [
  {
    name: "Mac",
    tag: "MACOS 14+",
    body: "Labels, Proton Drive, podcasts, USB MP3 player sync, Mystery Album, and a menu bar player.",
    kind: "mac",
    shot: { src: "/screens/mac-labels.webp", alt: "Bebop for Mac browsing a record label", width: 3104, height: 1904 },
  },
  {
    name: "iPhone",
    tag: "IOS 17+",
    body: "Your library in your pocket, with a mini player, full‑screen Now Playing, Jam and Discogs.",
    kind: "phone",
    shot: { src: "/screens/iphone-now-playing.webp?v=2", alt: "Bebop on iPhone showing Now Playing", width: 1320, height: 2868 },
  },
  {
    name: "iPad",
    tag: "IPADOS 17+",
    body: "The iOS app on iPad, with a sidebar layout on larger screens.",
    kind: "tablet",
    shot: { src: "/screens/ipad-albums.webp?v=2", alt: "Bebop on iPad showing Albums", width: 1320, height: 2868 },
  },
];

export const closingCta = {
  heading: "All yours. No algorithm.",
  body: "Bring the library you already own to your Mac, iPhone and iPad.",
  cta: "Download on the App Store",
};

export const support = {
  eyebrow: "Support",
  heading: "Need a hand?",
  body: "Questions, bug reports, and feedback are welcome. You can also use Feedback in Bebop’s Settings, which opens an email draft in your mail app.",
};

export const footer = {
  links: [
    { href: "/#privacy", label: "Privacy" },
    { href: "/#support", label: "Support" },
  ],
  copyright: "© 2026 Bebop",
};

export type PolicySection = { title: string; body: string };

// Exact text of PrivacySettingsPane in the Bebop app (Shared/SettingsPanes.swift).
export const privacyIntro = "Bebop collects no analytics, tracking data, or advertising identifiers.";

export const privacySections: PolicySection[] = [
  {
    title: "Your Music Stays Local",
    body: "Bebop reads music directly from the folders you choose (local, iCloud Drive, Dropbox, or Proton Drive). Your library index, metadata edits, playlists, play counts, custom artwork, and backups are stored locally on your device. Bebop does not require an account and never uploads your audio files.",
  },
  {
    title: "Optional Playlist Sharing",
    body: "If you choose to claim a @username in Settings, Bebop sends your chosen username, optional display name, and a client-side SHA-256 hash of your recovery phrase to the Bebop sharing server (sharing.bebopmusicplayer.com, or a custom server you configure). When you send a playlist to a friend, only the playlist metadata (track titles, artists, and albums — never audio files) is stored in their inbox until they accept or dismiss it. No email address is required. You can permanently delete your sharing account at any time with Delete Account in Settings ▸ Sharing, which removes your username, display name, stored recovery phrase hash, and any playlists still waiting in inboxes from the sharing server.",
  },
  {
    title: "Optional Discogs Integration",
    body: "If you connect Discogs, Bebop stores your personal access token locally on your device and communicates directly with the Discogs API to display your collection, wantlist, and seller listings or add/update releases you choose.",
  },
  {
    title: "Metadata, Artwork, Lyrics & Podcasts",
    body: "When you run Refresh Library, Find Missing Info, Artwork fetch, Lyrics, or subscribe to Podcasts, Bebop sends only the relevant search query (artist, album, or track name) or fetches the RSS feed URL you subscribe to from public services such as Apple Music/iTunes, Deezer, MusicBrainz, Wikipedia, Last.fm, LRCLIB, or your podcast hosts.",
  },
  {
    title: "Local Wi-Fi Jam",
    body: "Jam sessions connect devices directly over your local Wi-Fi network using Bonjour. Jam traffic never leaves your local network and is not sent to any external server.",
  },
  {
    title: "Feedback & Contact",
    body: "Using Feedback in Settings opens a plain-text email draft in your own mail app addressed to support@bebopmusicplayer.com. Nothing is sent automatically. For privacy questions, email support@bebopmusicplayer.com.",
  },
];
