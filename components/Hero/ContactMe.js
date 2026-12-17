import React from "react";

import { FaLinkedin, FaGithub } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { SiGmail, SiGooglemaps } from "react-icons/si";
import { useCopy } from "../../lib/useCopy";

const iconClass = "text-2xl";

const ContactMe = () => {
  const t = useCopy();
  const subject = encodeURIComponent(t.mailSubject);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Brasília, DF, Brasil")}`;

  return (
    <div className="mt-8">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute">
        {t.contact}
      </p>
      <p className="mt-4 flex items-center gap-3">
        <a href="https://www.linkedin.com/in/joirneto/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-paper hover:border-orange hover:text-orange">
          <FaLinkedin className={iconClass} />
        </a>
        <a href="https://github.com/joirneto" target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-paper hover:border-orange hover:text-orange">
          <FaGithub className={iconClass} />
        </a>
        <a href={`mailto:joirneto@gmail.com?subject=${subject}`} aria-label="Email" className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-paper hover:border-orange hover:text-orange">
          <SiGmail className={iconClass} />
        </a>
        <a
          href={`https://api.whatsapp.com/send?phone=5585988111469&text=${subject}`}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-paper hover:border-orange hover:text-orange"
        >
          <IoLogoWhatsapp className={iconClass} />
        </a>
      </p>
      <a
        href={mapsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={t.mapsLabel}
        title={t.mapsLabel}
        className="mt-4 inline-flex items-center gap-2 text-sm text-mute hover:text-paper"
      >
        <SiGooglemaps className="text-base text-[#EA4335]" />
        <span>{t.location}</span>
      </a>
    </div>
  );
};

export default ContactMe;
