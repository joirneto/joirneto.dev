import React from "react";
import { useCopy } from "../../lib/useCopy";

const Skills = () => {
  const t = useCopy();

  return (
    <div>
      <h3 className="text-orange text-4xl text-center font-bold uppercase mt-10 mb-5">
        {t.skillsTitle}
      </h3>
      <div className="mx-8 bg-white rounded-lg shadow-lg py-6 px-6 lg:px-12">
        <ul className="flex flex-wrap justify-center">
          {t.skills.map((skill) => (
            <li
              key={skill}
              className="m-1 px-3 py-1 border border-orange text-orange rounded text-sm"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Skills;
