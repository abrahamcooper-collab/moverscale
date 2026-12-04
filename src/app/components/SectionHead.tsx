import ScrollRevealText from "./ScrollRevealText";
import MoveIcon from "./MoveIcons";

/**
 * Heading for the newer homepage/inner sections: a small eyebrow with a truck
 * on a dashed "road" (the site's minimal moving motif), the template's
 * word-reveal title, and an optional subline.
 */
export default function SectionHead({
  eyebrow,
  title,
  sub,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-head section-head--${align}`}>
      <p className="section-head__eyebrow">
        <MoveIcon name="truck" className="section-head__truck" />
        <span className="section-head__road" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="section-head__title">
        <ScrollRevealText text={title} />
      </h2>
      {sub && <p className="section-head__sub">{sub}</p>}
    </div>
  );
}
