import MoveIcon from "./MoveIcons";
import { MOVER_STORIES, WEBSITES, CAMPAIGN_RESULTS } from "@/content/portfolio";

// "Real Businesses. Real Results." — client names only (no logo files yet), movers first.
const CLIENTS = Array.from(
  new Set([
    ...MOVER_STORIES.map((story) => story.company),
    ...WEBSITES.map((site) => site.name),
    ...CAMPAIGN_RESULTS.map((result) => result.company),
  ]),
);

export default function ClientStrip() {
  return (
    <section className="clients" aria-label="Our clients">
      <p className="clients__label">Real businesses. Real results.</p>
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
