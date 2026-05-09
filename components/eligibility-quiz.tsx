"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

type Outcome = {
  heading: string;
  body: string;
  showContact?: boolean;
};

type Question = {
  question: string;
  failOn: "Yes" | "No";
  outcome: Outcome;
};

const questions: Question[] = [
  {
    question: "Are you currently a UK resident?",
    failOn: "No",
    outcome: {
      heading: "Unfortunately you do not qualify",
      body: "RepLink nominees must be UK residents. You are welcome to apply again if your situation changes.",
    },
  },
  {
    question: "Are you 18 years of age or older?",
    failOn: "No",
    outcome: {
      heading: "Unfortunately you do not qualify",
      body: "You must be at least 18 to enter into a formal nominee arrangement.",
    },
  },
  {
    question: "Are you currently receiving any UK government benefits such as Universal Credit, Housing Benefit, ESA, or PIP?",
    failOn: "Yes",
    outcome: {
      heading: "This role may not be right for you",
      body: "This role may affect your benefit entitlement. To protect your financial situation we cannot proceed with your application. We recommend speaking to a benefits adviser before pursuing this type of arrangement.",
    },
  },
  {
    question: "Do you have a valid UK passport or UK driving licence?",
    failOn: "No",
    outcome: {
      heading: "Unfortunately you do not qualify",
      body: "A valid photo ID is required for the verification process.",
    },
  },
  {
    question: "Have you ever been disqualified from acting as a UK company director?",
    failOn: "Yes",
    outcome: {
      heading: "Unfortunately you do not qualify",
      body: "Individuals with a director disqualification order cannot be appointed to this role.",
    },
  },
  {
    question: "Do you understand that this role involves completing a UK Amazon Seller verification using your own identity documents?",
    failOn: "No",
    outcome: {
      heading: "Let us explain more first",
      body: "Contact hello@replink.co.uk and we will explain exactly what is involved before you decide.",
      showContact: true,
    },
  },
  {
    question: "Would you be comfortable proceeding under a written agreement if you qualify?",
    failOn: "No",
    outcome: {
      heading: "No problem",
      body: "There is no pressure to proceed. Contact hello@replink.co.uk if you would like more information first.",
      showContact: true,
    },
  },
];

const TOTAL = questions.length;

type View =
  | { kind: "question"; index: number }
  | { kind: "outcome"; outcome: Outcome; questionIndex: number }
  | { kind: "pass" }
  | { kind: "submitted" };

const inputCls =
  "w-full rounded border border-gray-300 bg-white px-4 py-2.5 text-[15px] text-gray-900 placeholder-gray-400 transition focus:border-blue-700 focus:outline-none md:text-sm";

const selectCls =
  "w-full rounded border border-gray-300 bg-white px-4 py-2.5 text-[15px] text-gray-900 transition focus:border-blue-700 focus:outline-none md:text-sm";

function ProgressBar({ index }: { index: number }) {
  const pct = Math.round(((index + 1) / TOTAL) * 100);
  return (
    <div className="mb-10">
      <div className="mb-3 flex items-center justify-between text-sm text-gray-400 md:text-xs">
        <span>Question {index + 1} of {TOTAL}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-px w-full bg-gray-200">
        <div
          className="h-px bg-blue-700 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <section className="bg-white pt-16">
      <div className="mx-auto max-w-[1100px] px-6 py-10 md:py-14">
        <a
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-[15px] text-gray-500 transition hover:text-gray-900 md:text-sm"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          Back to home
        </a>
        <div className="max-w-lg">
          {children}
        </div>
      </div>
    </section>
  );
}

export default function EligibilityForm() {
  const [view, setView] = useState<View>({ kind: "question", index: 0 });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [telegram, setTelegram] = useState("");
  const [phone, setPhone] = useState("");
  const [consent1, setConsent1] = useState(false);
  const [consent2, setConsent2] = useState(false);

  function answer(value: "Yes" | "No") {
    if (view.kind !== "question") return;
    const q = questions[view.index];
    if (value === q.failOn) {
      setView({ kind: "outcome", outcome: q.outcome, questionIndex: view.index });
    } else if (view.index + 1 < TOTAL) {
      setView({ kind: "question", index: view.index + 1 });
    } else {
      setView({ kind: "pass" });
    }
  }

  function previousQuestion() {
    if (view.kind === "question" && view.index > 0) {
      setView({ kind: "question", index: view.index - 1 });
    }
  }

  function backToQuestion() {
    if (view.kind === "outcome") {
      setView({ kind: "question", index: view.questionIndex });
    }
  }

  if (view.kind === "submitted") {
    return (
      <PageWrapper>
        <div className="border-t border-gray-200 pt-12">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Application received
          </h1>
          <p className="max-w-md text-base leading-relaxed text-gray-500 md:text-[15px]">
            Thank you. We will review your submission and be in touch within 24 hours with your next steps.
          </p>
        </div>
      </PageWrapper>
    );
  }

  if (view.kind === "pass") {
    return (
      <PageWrapper>
        <div className="border-t border-gray-200 pt-8">
          <h1 className="mb-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            You qualify
          </h1>
          <p className="mb-7 text-base leading-relaxed text-gray-500 md:text-[15px]">
            Fill in your details and we will review your submission and contact you within 24 hours with the next steps.
          </p>
          <form
            className="space-y-4"
            onSubmit={(e) => { e.preventDefault(); setView({ kind: "submitted" }); }}
          >
            <div>
              <label htmlFor="apply-name" className="mb-1.5 block text-[15px] font-medium text-gray-700 md:text-sm">
                Full Name
              </label>
              <input
                id="apply-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputCls}
                placeholder="Jane Smith"
                autoComplete="name"
              />
            </div>

            <div>
              <label htmlFor="apply-email" className="mb-1.5 block text-[15px] font-medium text-gray-700 md:text-sm">
                Email Address
              </label>
              <input
                id="apply-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputCls}
                placeholder="jane@example.com"
                autoComplete="email"
              />
            </div>

            <div>
              <label htmlFor="apply-age" className="mb-1.5 block text-[15px] font-medium text-gray-700 md:text-sm">
                Age Group
              </label>
              <select
                id="apply-age"
                required
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
                className={selectCls}
              >
                <option value="">Select...</option>
                <option>18–24</option>
                <option>25–44</option>
                <option>45–64</option>
                <option>65+</option>
              </select>
            </div>

            <div>
              <p className="mb-2 text-[15px] text-gray-500 md:text-sm">
                Preferred contact is via Telegram. Enter your username below.
              </p>
              <label htmlFor="apply-telegram" className="mb-1.5 block text-[15px] font-medium text-gray-700 md:text-sm">
                Telegram Username
              </label>
              <input
                id="apply-telegram"
                type="text"
                required
                value={telegram}
                onChange={(e) => setTelegram(e.target.value)}
                className={inputCls}
                placeholder="@yourusername"
                autoComplete="off"
              />
              <p className="mt-1.5 text-xs text-gray-400">Example: @yourusername</p>
            </div>

            <div>
              <label htmlFor="apply-phone" className="mb-1.5 block text-[15px] font-medium text-gray-700 md:text-sm">
                Phone Number <span className="font-normal text-gray-400">(optional)</span>
              </label>
              <input
                id="apply-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputCls}
                placeholder="+44 7700 900000"
                autoComplete="tel"
              />
            </div>

            <p className="text-xs text-gray-400">
              If you do not use Telegram, we can contact you by email instead.
            </p>

            <div className="space-y-2 pt-2">
              <label className="flex cursor-pointer items-start gap-3 py-1 text-[15px] text-gray-700 md:text-sm">
                <input
                  type="checkbox"
                  required
                  checked={consent1}
                  onChange={(e) => setConsent1(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-blue-700"
                />
                <span>
                  I have read and agree to the{" "}
                  <a
                    href="/privacy-policy"
                    target="_blank"
                    rel="noopener"
                    className="text-blue-700 underline transition hover:text-blue-900"
                  >
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>
              <label className="flex cursor-pointer items-start gap-3 py-1 text-[15px] text-gray-700 md:text-sm">
                <input
                  type="checkbox"
                  required
                  checked={consent2}
                  onChange={(e) => setConsent2(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-blue-700"
                />
                <span>I agree to be contacted about my application and next steps.</span>
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center rounded bg-blue-700 text-[15px] font-medium text-white transition hover:bg-blue-800"
            >
              Complete Application
            </button>
            <p className="text-xs text-gray-400">
              We will contact approved applicants using the details provided above.
            </p>
          </form>
        </div>
      </PageWrapper>
    );
  }

  if (view.kind === "outcome") {
    return (
      <PageWrapper>
        <div className="border-t border-gray-200 pt-12">
          <h1 className="mb-4 text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
            {view.outcome.heading}
          </h1>
          <p className="mb-10 max-w-md text-base leading-relaxed text-gray-500 md:text-[15px]">
            {view.outcome.body}
          </p>
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
            {view.outcome.showContact && (
              <a
                href="mailto:hello@replink.co.uk"
                className="inline-flex h-12 w-full items-center justify-center rounded bg-blue-700 px-7 text-[15px] font-medium text-white transition hover:bg-blue-800 sm:w-auto"
              >
                Contact our team
              </a>
            )}
            <button
              type="button"
              onClick={backToQuestion}
              className="inline-flex items-center gap-1.5 text-[15px] text-gray-500 transition hover:text-gray-900 md:text-sm"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2} />
              Go back and change my answer
            </button>
          </div>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="border-t border-gray-200 pt-10">
        <ProgressBar index={view.index} />
        <h1 className="mb-10 text-2xl font-bold leading-snug tracking-tight text-gray-900 md:text-[28px] md:leading-tight">
          {questions[view.index].question}
        </h1>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => answer("Yes")}
            className="inline-flex h-12 items-center justify-center rounded border border-gray-300 text-[15px] font-medium text-gray-900 transition hover:border-blue-700 hover:bg-blue-50 hover:text-blue-700"
          >
            Yes
          </button>
          <button
            type="button"
            onClick={() => answer("No")}
            className="inline-flex h-12 items-center justify-center rounded border border-gray-300 text-[15px] font-medium text-gray-900 transition hover:border-blue-700 hover:bg-blue-50 hover:text-blue-700"
          >
            No
          </button>
        </div>
        {view.index > 0 && (
          <button
            type="button"
            onClick={previousQuestion}
            className="mt-7 inline-flex items-center gap-1.5 text-[15px] text-gray-500 transition hover:text-gray-900 md:text-sm"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
            Previous question
          </button>
        )}
      </div>
    </PageWrapper>
  );
}
