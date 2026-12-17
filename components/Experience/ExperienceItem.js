import React from "react";

const ExperienceItem = ({ position }) => {
  return (
    <div className="border-dashed border-t mx-6 px-6 lg:px-12 py-6">
      <h4 className="text-lg uppercase font-bold mb-2 text-orange">
        {position.position}
      </h4>
      <p className="text-sm">
        <span className="font-bold">{position.institution}</span>
        <br />
        {position.employmentType}
        <br />
        {position.startDate} – {position.endDate}
      </p>
      {position.description && (
        <p className="text-sm mt-3">{position.description}</p>
      )}
      {position.highlights && (
        <ul className="text-sm list-disc pl-5 mt-3 space-y-1">
          {position.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {position.technologies && (
        <p className="text-sm mt-3">{position.technologies}</p>
      )}
    </div>
  );
};

export default ExperienceItem;
