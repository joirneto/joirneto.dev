import React from "react";
import Section from "../Section";
import { useCopy } from "../../lib/useCopy";

const Skills = () => {
  const t = useCopy();

  return (
    <Section title={t.skillsTitle}>
      <ul className="flex flex-wrap gap-2">
        {t.skills.map((skill) => (
          <li
            key={skill}
            className="border border-line px-3 py-1 font-mono text-xs uppercase tracking-wider text-paper/80"
          >
            {skill}
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Skills;
