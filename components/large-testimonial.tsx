import { Check } from "lucide-react";

const bullets = [
  "Written agreement before proceeding",
  "Defined process and role explanation",
  "Guided onboarding rather than self-service confusion",
  "Clear payment structure",
  "Staged disclosure before documents are requested",
];

export default function YourProtections() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1100px] px-6 pb-24 md:pb-32">

        <div className="mb-14 border-t border-gray-200 pt-12">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-blue-700">
            Process &amp; Documentation
          </p>
          <h2 className="max-w-lg text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            A controlled, documented process
          </h2>
        </div>

        <div className="grid gap-10 md:grid-cols-2 md:gap-20">
          <p className="text-base leading-relaxed text-gray-500 md:text-[15px]">
            Approved candidates are only moved forward after a review step.
            Before onboarding continues, we explain the role, the agreement, the verification process,
            and the payment structure in plain language so you understand what you are agreeing to.
          </p>
          <ul className="space-y-0">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 border-t border-gray-100 py-4">
                <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-blue-700" strokeWidth={2.5} />
                <span className="text-[15px] text-gray-600 md:text-sm">{bullet}</span>
              </li>
            ))}
            <li className="border-t border-gray-100" />
          </ul>
        </div>

      </div>
    </section>
  );
}
