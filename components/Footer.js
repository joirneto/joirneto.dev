import React from "react";
import { useCopy } from "../lib/useCopy";

export default function Footer() {
  const t = useCopy();

  return (
    <footer className="mx-auto max-w-5xl px-6 py-12 md:px-10">
      <p className="border-t border-line pt-6 font-mono text-xs uppercase tracking-wider text-mute">
        {t.footer}{" "}
        <a href="https://github.com/joirneto/joirneto.dev" className="text-paper hover:text-orange">
          github.com/joirneto/joirneto.dev
        </a>
      </p>
    </footer>
  );
}
