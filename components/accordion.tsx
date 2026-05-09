"use client";

import { useState } from "react";

type AccordionProps = {
  children: React.ReactNode;
  title: string;
  id: string;
  active?: boolean;
};

export default function Accordion({ children, title, id, active = false }: AccordionProps) {
  const [open, setOpen] = useState<boolean>(active);

  return (
    <div className="border-t border-gray-200">
      <button
        className="flex w-full items-center justify-between py-6 text-left"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={`accordion-text-${id}`}
      >
        <span className="text-base font-semibold text-gray-900 md:text-[15px]">{title}</span>
        <span className="ml-8 shrink-0 text-gray-400" aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>
      <div
        id={`accordion-text-${id}`}
        role="region"
        className={`grid overflow-hidden transition-all duration-200 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-6 text-base leading-relaxed text-gray-500 md:text-[15px]">{children}</p>
        </div>
      </div>
    </div>
  );
}
