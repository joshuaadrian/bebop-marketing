import type { ReactNode } from "react";

export function Eyebrow({ children, as: Tag = "p" }: { children: ReactNode; as?: "p" | "div" | "span" }) {
  return <Tag className="eyebrow">{children}</Tag>;
}
