import React from "react";
import Section from "../Section";
import ExperienceItem from "./ExperienceItem";
import { useCopy } from "../../lib/useCopy";

const Experience = () => {
  const t = useCopy();

  return (
    <Section title={t.experienceTitle}>
      <div>
        {t.positions.map((position) => (
          <ExperienceItem key={position.position + position.startDate} position={position} />
        ))}
      </div>
    </Section>
  );
};

export default Experience;
