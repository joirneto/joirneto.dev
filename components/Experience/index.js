import React from "react";
import ExperienceItem from "./ExperienceItem";
import { useCopy } from "../../lib/useCopy";

const Experience = () => {
  const t = useCopy();

  return (
    <div>
      <h3 className="text-orange text-4xl text-center font-bold uppercase mt-10 mb-5">
        {t.experienceTitle}
      </h3>
      <div className="mx-8 bg-white rounded-lg shadow-lg py-6">
        {t.positions.map((position) => (
          <ExperienceItem key={position.position + position.startDate} position={position} />
        ))}
      </div>
    </div>
  );
};

export default Experience;
