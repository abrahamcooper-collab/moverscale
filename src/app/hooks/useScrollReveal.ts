import { useEffect, useRef, useState } from "react";

export function useScrollReveal() {
  const [visibleIndexes, setVisibleIndexes] = useState<number[]>([]);
  // Typed loosely as HTMLElement so any section/div/footer can take the ref.
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            setVisibleIndexes((prev) => (prev.includes(index) ? prev : [...prev, index]));
          } else {
            // Remove index when element leaves view so animation re-runs every time on revisit!
            setVisibleIndexes((prev) => prev.filter((i) => i !== index));
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    const elements = containerRef.current?.querySelectorAll(".reveal-up");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return { containerRef, isVisible: (i: number) => visibleIndexes.includes(i) };
}
