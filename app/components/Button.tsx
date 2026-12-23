import type { ReactNode } from "react";

type Props = {
  href: string;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  icon?: ReactNode;
  className?: string;
  /** Marks a link that has no real URL yet (href "#"). */
  placeholder?: string;
  children: ReactNode;
};

export function Button({ href, variant = "primary", size = "md", icon, className, placeholder, children }: Props) {
  const cls = ["btn", variant, size === "lg" ? "lg" : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <a className={cls} href={href} {...(placeholder ? { "data-placeholder": placeholder } : {})}>
      {icon}
      {children}
    </a>
  );
}
