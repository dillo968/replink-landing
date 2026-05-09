import Accordion from "@/components/accordion";

const faqs = [
  {
    q: "What exactly is this role?",
    a: "You act as the verified UK account holder for an international seller's UK company. You complete a one-time identity verification, and after that the seller operates their business. You receive £500 per year for holding the role.",
  },
  {
    q: "Why do international sellers need someone like me?",
    a: "Some international sellers need a UK-resident verified account holder to operate on the UK marketplace. RepLink connects approved UK residents with these arrangements.",
  },
  {
    q: "What do I actually have to do?",
    a: "You complete a one-time account verification using your passport or driving licence and proof of UK address. The team guides you through the process.",
  },
  {
    q: "When and how do I get paid?",
    a: "Payment terms are explained clearly before you proceed. If approved and completed, payment is made to your UK bank account according to the agreement.",
  },
  {
    q: "Is this legal?",
    a: "The arrangement is handled through written agreements and a structured onboarding process. You are shown the relevant terms before deciding whether to proceed.",
  },
  {
    q: "Will this affect my benefits?",
    a: "It can. If you receive UK government benefits, this role may not be suitable. We screen for this during eligibility.",
  },
  {
    q: "What are my legal responsibilities?",
    a: "Your responsibilities are explained in the agreement before anything begins, so you know exactly what you are agreeing to.",
  },
  {
    q: "What if I want to stop?",
    a: "If you want to stop, the team explains the next steps and manages the formal process with you.",
  },
  {
    q: "Is my personal data safe?",
    a: "We handle personal data in line with UK privacy and data protection requirements. Our privacy policy is linked in the footer.",
  },
  {
    q: "How long does the whole process take?",
    a: "The exact timeline varies, but most eligible applicants can be reviewed and moved through the process within a few weeks.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-[1100px] px-6 pb-24 md:pb-32">

        <div className="mb-16 border-t border-gray-200 pt-12">
          <h2 className="max-w-md text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Questions people usually ask
          </h2>
        </div>

        <div className="max-w-2xl">
          {faqs.map(({ q, a }, i) => (
            <Accordion key={q} title={q} id={`faq-${i + 1}`} active={i === 0}>
              {a}
            </Accordion>
          ))}
          <div className="border-t border-gray-200" />
        </div>

      </div>
    </section>
  );
}
