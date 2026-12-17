import React from "react";
import Section from "../Section";
import { useCopy } from "../../lib/useCopy";

const Projects = () => {
  const t = useCopy();

  return (
    <Section title={t.projectTitle}>
      <article className="max-w-3xl border border-line p-6">
        <p className="font-mono text-xs uppercase tracking-wider text-mute">
          {t.projectDates}
        </p>
        <h4 className="font-display mt-2 text-2xl text-paper">
          <a
            href="https://github.com/joirneto/app-deposito-moda-intima"
            target="_blank"
            rel="noreferrer"
            className="hover:text-orange"
          >
            {t.projectName}
          </a>
        </h4>
        <p className="mt-3 text-sm leading-relaxed text-paper/80">{t.projectBody}</p>
      </article>
    </Section>
  );
};

export default Projects;
