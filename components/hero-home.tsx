import { Check } from "lucide-react";

const trustItems = [
  "Written agreement",
  "Fixed annual payment",
  "Guided onboarding",
  "Clear process",
];

export default function HeroHome() {
  return (
    <section className="bg-white pt-16">
      <div className="mx-auto max-w-[1100px] px-6">
        <div className="border-t border-gray-200 pt-20 pb-24 md:pt-28 md:pb-32">

          <p className="mb-6 text-sm font-medium uppercase tracking-widest text-blue-700">
            For UK Residents Only
          </p>

          <h1 className="mb-8 max-w-3xl text-[2.5rem] font-bold leading-[1.1] tracking-tight text-gray-900 md:text-6xl">
            Get paid £500 a year to act as a verified director for a UK Amazon seller company.
          </h1>

          <p className="mb-10 max-w-xl text-lg leading-relaxed text-gray-500">
            We work with approved candidates who are appointed to a UK company, complete a one-time identity check, and move forward under a written agreement with a fixed annual payment.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="/apply"
              className="inline-flex h-12 w-full items-center justify-center rounded bg-blue-700 px-7 text-[15px] font-medium text-white transition hover:bg-blue-800 sm:w-auto"
            >
              See If I Qualify
            </a>
            <a
              href="#how-it-works"
              className="inline-flex h-12 w-full items-center justify-center rounded border border-gray-300 px-7 text-[15px] font-medium text-gray-700 transition hover:border-gray-400 hover:bg-gray-50 sm:w-auto"
            >
              How It Works
            </a>
          </div>

          <p className="mt-4 text-[15px] text-gray-400 md:text-sm">
            Takes around 60 seconds. No fee to apply. We review eligibility before any documents are requested.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-3.5 border-t border-gray-100 pt-8 sm:grid-cols-2 sm:max-w-md">
            {trustItems.map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-[15px] text-gray-600 md:text-sm">
                <Check className="h-3.5 w-3.5 shrink-0 text-blue-700" strokeWidth={2.5} />
                {item}
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-gray-100 pt-8">
            <p className="mb-5 text-sm text-gray-400 md:text-xs">
              Relevant to marketplace-based ecommerce sellers, including
            </p>
            <div className="grid max-w-md grid-cols-2 items-center gap-x-6">
              <div className="flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo-amazon.svg"
                  alt="Amazon"
                  width={155}
                  height={48}
                  loading="eager"
                  decoding="async"
                  className="h-11 w-auto sm:h-12"
                  style={{ filter: "grayscale(1) opacity(0.6)" }}
                />
              </div>
              <div className="flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo-temu.svg"
                  alt="Temu"
                  width={80}
                  height={80}
                  loading="eager"
                  decoding="async"
                  className="h-[72px] w-[72px] sm:h-20 sm:w-20"
                  style={{ filter: "grayscale(1) opacity(0.6)" }}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
