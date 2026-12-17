import React from "react";
import Section from "../Section";
import { useCopy } from "../../lib/useCopy";

const Certifications = () => {
  const t = useCopy();

  return (
    <Section title={t.certificationsTitle}>
      <div>
        {t.certifications.map((item) => (
          <div key={item.name} className="border-t border-line py-4 md:flex md:items-baseline md:justify-between md:gap-8">
            <h4 className="text-sm leading-relaxed text-paper/90">{item.name}</h4>
            <p className="mt-1 shrink-0 font-mono text-xs uppercase tracking-wider text-orange md:mt-0">
              {item.authority}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Certifications;
