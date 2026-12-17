import React from "react";

const EducationItem = ({ degree }) => {
  return (
    <article className="border border-line bg-white/[0.02] p-5">
      <p className="font-mono text-xs uppercase tracking-wider text-orange">
        {degree.dates}
      </p>
      <h4 className="font-display mt-2 text-xl text-paper">{degree.subject}</h4>
      <p className="mt-2 text-sm text-mute">
        {degree.degree}
        <br />
        {degree.institution}
      </p>
    </article>
  );
};

export default EducationItem;
