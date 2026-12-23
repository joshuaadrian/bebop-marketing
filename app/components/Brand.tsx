export function Mark({ className = "mk" }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/bebop-mark.svg" alt="" width={22} height={32} />
    </span>
  );
}

export function Brand({ href = "/#hero", size }: { href?: string; size?: "footer" }) {
  return (
    <a className={size === "footer" ? "brand brand-footer" : "brand"} href={href} aria-label="Bebop home">
      <Mark />
      <span className="bn">Bebop</span>
    </a>
  );
}
