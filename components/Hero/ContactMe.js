import React from "react";

import { FaLinkedin, FaGithub } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { SiGmail, SiGooglemaps } from "react-icons/si";
import { useCopy } from "../../lib/useCopy";

const ContactMe = () => {
  const t = useCopy();
  const subject = encodeURIComponent(t.mailSubject);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Brasília, DF, Brasil")}`;

  return (
    <div className="mx-8 px-8 relative border-orange border rounded md:px-16 pb-4 pt-10 mt-6">
      <h3 className="text-white bg-orange absolute py-2 px-6 top-0 -mt-5 text-2xl font-bold uppercase">
        {t.contact}
      </h3>
      <p className="text-center">
        <a href="https://www.linkedin.com/in/joirneto/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <FaLinkedin className="text-6xl md:text-7xl inline-block mr-6" />
        </a>
        <a href="https://github.com/joirneto" target="_blank" rel="noreferrer" aria-label="GitHub">
          <FaGithub className="text-6xl md:text-7xl inline-block mr-6" />
        </a>
        <a href={`mailto:joirneto@gmail.com?subject=${subject}`} aria-label="Email">
          <SiGmail className="text-6xl md:text-7xl inline-block mr-6" />
        </a>
        <a
          href={`https://api.whatsapp.com/send?phone=5585988111469&text=${subject}`}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
        >
          <IoLogoWhatsapp className="text-6xl md:text-7xl inline-block" />
        </a>
      </p>
      <a
        href={mapsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={t.mapsLabel}
        title={t.mapsLabel}
        className="mt-4 flex items-center justify-center gap-2 text-sm"
      >
        <SiGooglemaps className="text-lg text-[#EA4335]" />
        <span>{t.location}</span>
      </a>
    </div>
  );
};

export default ContactMe;
