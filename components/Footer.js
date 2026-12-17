import React from "react";
import { useCopy } from "../lib/useCopy";

export default function Footer() {
  const t = useCopy();

  return (
    <div>
      <p className="text-center my-8 py-4 border-t-2">
        {t.footer}
        <br />
        <a href="https://github.com/joirneto/joirneto.dev">
          https://github.com/joirneto/joirneto.dev
        </a>
      </p>
    </div>
  );
}
