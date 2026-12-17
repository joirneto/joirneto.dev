import React from "react";
import { useCopy } from "../../lib/useCopy";

const Certifications = () => {
  const t = useCopy();

  return (
    <div>
      <h3 className="text-orange text-4xl text-center font-bold uppercase mt-10 mb-5">
        {t.certificationsTitle}
      </h3>
      <div className="mx-8 bg-white rounded-lg shadow-lg px-6 lg:px-12">
        {t.certifications.map((item) => (
          <div key={item.name} className="border-t border-dashed py-4">
            <h4 className="font-bold">{item.name}</h4>
            <p className="text-orange">{item.authority}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certifications;
