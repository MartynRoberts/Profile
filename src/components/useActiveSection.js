import { useEffect, useState } from "react";

export default function useActiveSection(sections) {
  const [activeSection, setActiveSection] = useState();

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));
    function updateSection() {
      const root = document.documentElement;
      const atEnd =
        window.scrollY + window.innerHeight >= root.scrollHeight - 1;
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) + 40;
      const current = atEnd
        ? targets.at(-1)
        : targets.findLast(
            (target) => target.getBoundingClientRect().top <= offset,
          );
      setActiveSection(current?.id);
    }
    updateSection();
    window.addEventListener("scroll", updateSection);
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, [sections]);

  return activeSection;
}
