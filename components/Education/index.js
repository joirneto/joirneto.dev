import React from "react";
import EducationItem from "./EducationItem";
import { useCopy } from "../../lib/useCopy";

const Education = () => {
  const t = useCopy();

  return (
    <div>
      <h3 className="text-orange text-4xl text-center font-bold uppercase mt-10 mb-5">
        {t.educationTitle}
      </h3>
      <div className="mx-8 lg:grid lg:grid-cols-2 leading-none bg-white rounded-lg shadow-lg py-6">
        {t.degrees.map((degree) => (
          <EducationItem key={degree.subject} degree={degree} />
        ))}
      </div>
    </div>
  );
};

export default Education;
