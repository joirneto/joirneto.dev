import React from "react";
import Section from "../Section";
import EducationItem from "./EducationItem";
import { useCopy } from "../../lib/useCopy";

const Education = () => {
  const t = useCopy();

  return (
    <Section title={t.educationTitle}>
      <div className="grid gap-4 md:grid-cols-2">
        {t.degrees.map((degree) => (
          <EducationItem key={degree.subject} degree={degree} />
        ))}
      </div>
    </Section>
  );
};

export default Education;
