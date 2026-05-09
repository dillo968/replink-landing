import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms & Conditions — RepLink",
  description: "Terms and conditions governing the RepLink nominee director arrangement.",
};

const sectionH = "mb-4 text-lg font-semibold text-gray-900";
const proseBody = "space-y-4 text-base leading-relaxed text-gray-600 md:text-[15px]";
const proseList =
  "list-disc space-y-2.5 pl-6 text-base leading-relaxed text-gray-600 marker:text-gray-400 md:text-[15px]";

export default function TermsPage() {
  return (
    <section className="bg-white pt-16">
      <div className="mx-auto max-w-[1100px] px-6 py-16 md:py-24">

        <a
          href="/"
          className="mb-10 inline-flex items-center gap-1.5 text-[15px] text-gray-500 transition hover:text-gray-900 md:text-sm"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          Back to home
        </a>

        <div className="max-w-2xl">

          <div className="border-t border-gray-200 pt-10">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-3 text-sm text-gray-400">Last updated: 12th January 2026</p>
          </div>

          <div className="mt-14 space-y-12">

            <section>
              <h2 className={sectionH}>1. About these terms</h2>
              <div className={proseBody}>
                <p>
                  These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your use of the RepLink website at replink.co.uk and any
                  application you submit to participate in a nominee director arrangement facilitated by Replink, trading as Replink
                  Services (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;).
                </p>
                <p>
                  By using our website or submitting an application, you confirm that you have read, understood, and agree to these
                  Terms. If you do not agree, please do not use this website or submit an application.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>2. What RepLink does</h2>
              <div className={proseBody}>
                <p>
                  RepLink is an introductory service. We connect eligible UK residents (&ldquo;nominees&rdquo;) with international
                  ecommerce sellers who require a verified UK-resident director for their UK-registered company. We do not operate
                  those companies ourselves, nor do we act as an employer of nominees.
                </p>
                <p>
                  Any formal appointment as a director is governed by a separate written nominee director agreement entered into
                  directly between the nominee and the relevant company. These Terms govern your relationship with RepLink only.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>3. Eligibility</h2>
              <div className={proseBody}>
                <p>To apply through RepLink, you must:</p>
              </div>
              <ul className={`${proseList} mt-4`}>
                <li>Be a UK resident aged 18 or over.</li>
                <li>Hold a valid UK passport or UK driving licence.</li>
                <li>Not be subject to a director disqualification order.</li>
                <li>Not be receiving UK government benefits that may be affected by a directorship (including Universal Credit, Housing Benefit, ESA, or PIP).</li>
                <li>Understand that the role involves completing an identity verification using your own documents.</li>
              </ul>
              <div className={`${proseBody} mt-4`}>
                <p>
                  We reserve the right to decline any application at our discretion. Passing our eligibility questionnaire does not
                  guarantee placement or a written agreement.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>4. The application process</h2>
              <div className={proseBody}>
                <p>
                  Submitting an application through our website constitutes an expression of interest only. It does not create any
                  binding obligation on either party. We will review your submission and contact you if we consider you a suitable
                  candidate.
                </p>
                <p>
                  We may request additional information or documentation during our review. You agree to provide accurate, complete,
                  and up-to-date information throughout the process.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>5. The nominee director arrangement</h2>
              <div className={proseBody}>
                <p>
                  If you are accepted, the terms of your appointment — including payment, responsibilities, duration, and exit
                  conditions — will be set out in a written nominee director agreement. That agreement is the legally binding
                  document governing your directorship.
                </p>
                <p>
                  You are strongly encouraged to read any written agreement carefully before signing. We recommend seeking
                  independent legal advice if you are unsure about any aspect of the arrangement.
                </p>
                <p>
                  RepLink does not provide legal, financial, or tax advice. Any figures cited on this website (including the
                  £500 annual payment) are illustrative and subject to the specific terms agreed in writing.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>6. Your responsibilities</h2>
              <div className={proseBody}>
                <p>You agree to:</p>
              </div>
              <ul className={`${proseList} mt-4`}>
                <li>Provide truthful and accurate information at all stages of the application.</li>
                <li>Notify us promptly if your circumstances change in a way that affects your eligibility.</li>
                <li>Not misuse our website or services for any unlawful purpose.</li>
                <li>Not attempt to circumvent our eligibility criteria.</li>
              </ul>
            </section>

            <section>
              <h2 className={sectionH}>7. No employment relationship</h2>
              <div className={proseBody}>
                <p>
                  Nothing in these Terms or in any nominee director arrangement creates an employment, agency, partnership, or
                  joint venture relationship between you and RepLink. You are not an employee, worker, or agent of RepLink.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>8. Limitation of liability</h2>
              <div className={proseBody}>
                <p>
                  To the fullest extent permitted by law, RepLink is not liable for any indirect, consequential, or incidental
                  loss arising from your use of this website or your participation in a nominee director arrangement. This
                  includes, without limitation, any impact on benefit entitlements, tax liability, or reputational harm.
                </p>
                <p>
                  Nothing in these Terms limits our liability for fraud, death, or personal injury caused by our negligence,
                  or any other liability that cannot be excluded under English law.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>9. Intellectual property</h2>
              <div className={proseBody}>
                <p>
                  All content on this website — including text, design, and trademarks — is owned by or licensed to RepLink.
                  You may not reproduce, distribute, or use any content without our prior written permission.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>10. Changes to these terms</h2>
              <div className={proseBody}>
                <p>
                  We may update these Terms from time to time. The date at the top of this page reflects when they were last
                  revised. Continued use of our website after changes are posted constitutes acceptance of the updated Terms.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>11. Governing law</h2>
              <div className={proseBody}>
                <p>
                  These Terms are governed by the laws of England and Wales. Any disputes arising from them will be subject
                  to the exclusive jurisdiction of the courts of England and Wales.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>12. Contact</h2>
              <div className={proseBody}>
                <p>
                  If you have any questions about these Terms, please contact us at{" "}
                  <a
                    href="mailto:hello@replink.co.uk"
                    className="text-blue-700 underline transition hover:text-blue-900"
                  >
                    hello@replink.co.uk
                  </a>
                  .
                </p>
              </div>
            </section>

          </div>
        </div>
      </div>
    </section>
  );
}
