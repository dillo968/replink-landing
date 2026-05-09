import { PenLine, Phone, FileText, ShieldCheck, Banknote } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const steps: { n: string; Icon: LucideIcon; title: string; body: string }[] = [
  {
    n: "1",
    Icon: PenLine,
    title: "Apply",
    body: "Answer a few questions so we can confirm whether you may be eligible for the role.",
  },
  {
    n: "2",
    Icon: Phone,
    title: "Speak with our team",
    body: "If you qualify, we explain the company setup, your role, the agreement, and the verification process before anything moves forward.",
  },
  {
    n: "3",
    Icon: FileText,
    title: "Review the agreement",
    body: "Approved candidates receive written documentation covering payment, scope, and the process in plain language.",
  },
  {
    n: "4",
    Icon: ShieldCheck,
    title: "Complete verification",
    body: "You complete the required identity check once, with guidance from our team.",
  },
  {
    n: "5",
    Icon: Banknote,
    title: "Receive your payment",
    body: "You are paid according to the agreed terms once onboarding is complete.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white">
      <div className="mx-auto max-w-[1100px] px-6 pb-24 md:pb-32">

        <div className="mb-14 border-t border-gray-200 pt-12">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-blue-700">
            The Process
          </p>
          <h2 className="max-w-sm text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            How it works
          </h2>
        </div>

        <div className="divide-y divide-gray-100">
          {steps.map(({ n, Icon, title, body }) => (
            <div key={n} className="flex gap-6 py-9 sm:gap-8 md:gap-16">
              <div className="w-5 shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-blue-700">
                {n}
              </div>
              <div className="grid flex-1 gap-2 md:grid-cols-[240px_1fr] md:gap-16">
                <div className="flex items-start gap-2.5">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" strokeWidth={1.5} />
                  <h3 className="text-base font-semibold text-gray-900 md:text-[15px]">{title}</h3>
                </div>
                <p className="text-base leading-relaxed text-gray-500 md:text-[15px]">{body}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
