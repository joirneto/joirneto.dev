import React from "react";
import { useCopy } from "../../lib/useCopy";

const Projects = () => {
  const t = useCopy();

  return (
    <div>
      <h3 className="text-orange text-4xl text-center font-bold uppercase mt-10 mb-5">
        {t.projectTitle}
      </h3>
      <div className="mx-8 bg-white rounded-lg shadow-lg py-6 px-6 lg:px-12">
        <h4 className="text-lg font-bold text-orange">
          <a
            href="https://github.com/joirneto/app-deposito-moda-intima"
            target="_blank"
            rel="noreferrer"
          >
            {t.projectName}
          </a>
        </h4>
        <p className="mt-2">{t.projectDates}</p>
        <p className="mt-2">{t.projectBody}</p>
      </div>
    </div>
  );
};

export default Projects;
