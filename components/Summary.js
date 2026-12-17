import React from "react";
import Section from "./Section";
import { useCopy } from "../lib/useCopy";

const Summary = () => {
  const t = useCopy();

  return (
    <Section title={t.whatIDo}>
      <div className="max-w-3xl space-y-4 border-l border-orange/70 pl-6">
        {t.about.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed text-paper/85 md:text-lg">
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
};

export default Summary;
