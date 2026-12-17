import React from "react";

export default function Section({ title, children }) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-10 md:px-10">
      <h3 className="section-title text-3xl md:text-4xl text-paper mb-8">
        <span className="text-orange">/ </span>
        {title}
      </h3>
      {children}
    </section>
  );
}
