import { BUSINESS } from "@/content/business";

/**
 * The business name as text, linked to its Google Business Profile. Use it
 * wherever "Moverscale" appears in copy — but never inside another link.
 */
export default function BusinessName({ className }: { className?: string }) {
  return (
    <a
      href={BUSINESS.gbpUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={{ color: "inherit", textDecoration: "inherit" }}
    >
      {BUSINESS.name}
    </a>
  );
}
