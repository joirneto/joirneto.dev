import React from "react";
import { useCopy } from "../lib/useCopy";

const Summary = () => {
  const t = useCopy();

  return (
    <div className="bg-white rounded-lg shadow-lg py-12 px-8 mx-8 lg:px-16">
      <h3 className="text-4xl text-center text-orange">{t.whatIDo}</h3>
      {t.about.map((paragraph) => (
        <p key={paragraph} className="text-lg text-justify mt-4">
          {paragraph}
        </p>
      ))}
    </div>
  );
};

export default Summary;
