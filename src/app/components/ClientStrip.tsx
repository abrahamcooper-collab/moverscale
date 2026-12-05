import MoveIcon from "./MoveIcons";
import { MOVER_STORIES, WEBSITES } from "@/content/portfolio";

// "Real Businesses. Real Results." — client names only (no logo files yet).
const CLIENTS = Array.from(
  new Set([
    ...MOVER_STORIES.map((story) => story.company),
    ...WEBSITES.map((site) => site.name),
  ]),
);

export default function ClientStrip() {
  return (
    <section className="clients" aria-label="Our clients">
      <p className="clients__label">Real Businesses. Real Results.</p>
      <ul className="clients__list">
        {CLIENTS.map((name) => (
          <li key={name}>
            <MoveIcon name="box" className="clients__icon" />
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
