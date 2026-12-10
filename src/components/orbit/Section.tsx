import { Infinity as InfinityIcon } from "lucide-react";
import type { ReactNode } from "react";

export function SectionHeading({
  number,
  label,
  title,
  text,
  light = false,
}: {
  number: string;
  label: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading ${light ? "on-dark" : ""}`}>
      <div className="eyebrow">
        <span>{number}</span>
        <i />
        {label}
      </div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function Section({
  children,
  id,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section {...(id ? { id } : {})} className={`content-section ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}

export function RefreshMark() {
  return <InfinityIcon size={20} />;
}
