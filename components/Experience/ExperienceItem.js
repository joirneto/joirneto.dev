import React from "react";

const ExperienceItem = ({ position }) => {
  return (
    <article className="border-t border-line py-8">
      <div className="md:flex md:items-baseline md:justify-between md:gap-8">
        <h4 className="font-display text-2xl text-paper">{position.position}</h4>
        <p className="mt-1 font-mono text-xs uppercase tracking-wider text-orange md:mt-0 md:text-right">
          {position.startDate} – {position.endDate}
        </p>
      </div>
      <p className="mt-2 text-sm text-mute">
        <span className="text-paper">{position.institution}</span>
        {" · "}
        {position.employmentType}
      </p>
      {position.description && (
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-paper/85">
          {position.description}
        </p>
      )}
      {position.highlights && (
        <ul className="mt-4 max-w-3xl space-y-2 text-sm leading-relaxed text-paper/80">
          {position.highlights.map((item) => (
            <li key={item} className="pl-4 before:mr-2 before:text-orange before:content-['–']">
              {item}
            </li>
          ))}
        </ul>
      )}
      {position.technologies && (
        <p className="mt-4 max-w-3xl font-mono text-xs leading-relaxed text-mute">
          {position.technologies}
        </p>
      )}
    </article>
  );
};

export default ExperienceItem;
