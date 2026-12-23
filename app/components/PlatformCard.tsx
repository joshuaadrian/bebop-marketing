import { PlatformGlyph } from "./Icons";
import { Tag } from "./Tag";
import type { Platform } from "@/content/landing";

export function PlatformCard({ platform }: { platform: Platform }) {
  const { shot } = platform;
  return (
    <div className="pcard">
      <div className={`pvis ${platform.kind}`}>
        {platform.kind === "mac" ? (
          <div className="macwin">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" />
          </div>
        ) : (
          <div className={platform.kind === "phone" ? "phone" : "tablet"}>
            <div className="scr">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" />
            </div>
          </div>
        )}
      </div>
      <div className="pcap">
        <span className="pi">
          <PlatformGlyph kind={platform.kind} />
        </span>
        <h3>{platform.name}</h3>
        <Tag>{platform.tag}</Tag>
      </div>
      <p>{platform.body}</p>
    </div>
  );
}
