import { Check } from "lucide-react";

const items = [
  "Fixed annual payment of £500",
  "A written agreement before proceeding",
  "A guided onboarding process",
  "A one-time verification process rather than ongoing active management",
  "Clear next steps before any documents are requested",
];

export default function WhatYouReceive() {
  return (
    <section id="what-you-earn" className="bg-gray-50">
      <div className="mx-auto max-w-[1100px] px-6 py-24 md:py-32">

        <div className="mb-14 border-t border-gray-200 pt-12">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-blue-700">
            Compensation
          </p>
          <h2 className="max-w-sm text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            What you receive
          </h2>
        </div>

        <div className="max-w-2xl">
          <ul className="divide-y divide-gray-200">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-3 py-5">
                <Check className="mt-1 h-4 w-4 shrink-0 text-blue-700" strokeWidth={2} />
                <span className="text-base font-medium text-gray-900 md:text-[15px]">{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-base leading-relaxed text-gray-500 md:text-[15px]">
            The value of this offer is not just the payment.
            It is the fact that the arrangement is structured, explained in advance, and handled through a defined process rather than left vague.
          </p>
        </div>

      </div>
    </section>
  );
}
