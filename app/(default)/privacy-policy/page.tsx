import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy — RepLink",
  description: "How RepLink collects, uses, stores, and protects personal data.",
};

const sectionH = "mb-4 text-lg font-semibold text-gray-900";
const proseBody = "space-y-4 text-base leading-relaxed text-gray-600 md:text-[15px]";
const proseList =
  "list-disc space-y-2.5 pl-6 text-base leading-relaxed text-gray-600 marker:text-gray-400 md:text-[15px]";

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-gray-400">Last updated: 12th January 2026</p>
          </div>

          <div className="mt-14 space-y-12">

            <section>
              <h2 className={sectionH}>1. Who we are</h2>
              <div className={proseBody}>
                <p>
                  This Privacy Policy explains how Replink trading as Replink Services (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;)
                  collects, uses, stores, and protects personal data when you visit replink.co.uk, complete our eligibility questionnaire,
                  submit an enquiry, or otherwise contact us.
                </p>
                <p>Company name: Replink</p>
                <p>Trading name: Replink Services</p>
                <p>
                  If we are required to appoint a Data Protection Officer, their details will be provided here.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>2. What personal data we collect</h2>
              <div className={proseBody}>
                <p>We may collect and process the following categories of personal data:</p>
              </div>
              <ul className={`${proseList} mt-4`}>
                <li>Identity data, such as your full name.</li>
                <li>Contact data, such as your email address and phone number.</li>
                <li>
                  Eligibility data, such as your country of residence, age eligibility, UK residency status, benefits-related screening
                  answers, and other responses you provide through our eligibility questionnaire.
                </li>
                <li>
                  Verification-readiness data, such as whether you hold the required identification documents.
                </li>
                <li>
                  Communication data, including messages, emails, form submissions, and notes relating to your enquiry or application.
                </li>
                <li>
                  Technical data, such as IP address, browser type, device information, pages viewed, and cookie or similar technology data.
                </li>
                <li>Marketing and preference data, including your communication preferences where you provide them.</li>
              </ul>
              <div className={`${proseBody} mt-4`}>
                <p>We only ask for information that is reasonably necessary for the relevant stage of our process.</p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>3. How we collect personal data</h2>
              <div className={proseBody}>
                <p>We collect personal data:</p>
              </div>
              <ul className={`${proseList} mt-4`}>
                <li>directly from you when you complete forms, answer eligibility questions, contact us, or otherwise communicate with us;</li>
                <li>automatically through cookies and similar technologies when you use our website, where applicable; and</li>
                <li>from service providers who help us operate the website, communications, and application process.</li>
              </ul>
            </section>

            <section>
              <h2 className={sectionH}>4. How we use your personal data</h2>
              <div className={proseBody}>
                <p>We may use your personal data to:</p>
              </div>
              <ul className={`${proseList} mt-4`}>
                <li>operate, maintain, and improve our website;</li>
                <li>review eligibility and assess whether to move your application to the next stage;</li>
                <li>contact you about your enquiry, questionnaire, or application;</li>
                <li>provide information about our process and next steps;</li>
                <li>maintain records of enquiries, applications, and communications;</li>
                <li>comply with legal, regulatory, fraud-prevention, and record-keeping obligations; and</li>
                <li>administer cookies, analytics, and website performance tools where permitted.</li>
              </ul>
            </section>

            <section>
              <h2 className={sectionH}>5. Lawful bases for processing</h2>
              <div className={proseBody}>
                <p>We rely on one or more of the following lawful bases under UK data protection law:</p>
              </div>
              <ul className={`${proseList} mt-4`}>
                <li>
                  <span className="font-medium text-gray-900">Consent</span>, where you choose to provide information,
                  opt in to communications, or accept non-essential cookies.
                </li>
                <li>
                  <span className="font-medium text-gray-900">Legitimate interests</span>, where it is necessary for us
                  to operate the website, respond to enquiries, assess potential applicants, prevent misuse, and run our
                  business efficiently, provided those interests are not overridden by your rights and freedoms.
                </li>
                <li>
                  <span className="font-medium text-gray-900">Legal obligation</span>, where we must process personal
                  data to comply with applicable law, regulation, or lawful requests.
                </li>
                <li>
                  <span className="font-medium text-gray-900">Pre-contract or contractual necessity</span>, where
                  processing is required to take steps at your request or to manage a relationship arising from an
                  approved application.
                </li>
              </ul>
            </section>

            <section>
              <h2 className={sectionH}>6. Who we share personal data with</h2>
              <div className={proseBody}>
                <p>
                  We may share personal data with trusted service providers and professional advisers only where reasonably
                  necessary, including:
                </p>
              </div>
              <ul className={`${proseList} mt-4`}>
                <li>website hosting, analytics, and technical support providers;</li>
                <li>CRM, communications, and form-processing providers;</li>
                <li>legal, compliance, and professional advisers;</li>
                <li>payment, administrative, or onboarding support providers; and</li>
                <li>public authorities, regulators, courts, or law enforcement where required by law or to protect legal rights.</li>
              </ul>
              <div className={`${proseBody} mt-4`}>
                <p>We do not sell your personal data.</p>
                <p>
                  Where we share personal data, we take reasonable steps to ensure it is used only for appropriate
                  business, legal, or operational purposes.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>7. International transfers</h2>
              <div className={proseBody}>
                <p>Some of our service providers may process personal data outside the UK.</p>
                <p>
                  Where personal data is transferred internationally, we take reasonable steps to ensure appropriate
                  safeguards are in place, such as using providers with suitable contractual and technical protections.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>8. Data retention</h2>
              <div className={proseBody}>
                <p>
                  We keep personal data only for as long as reasonably necessary for the purposes described in this
                  policy, including to:
                </p>
              </div>
              <ul className={`${proseList} mt-4`}>
                <li>respond to enquiries;</li>
                <li>manage eligibility reviews and applications;</li>
                <li>maintain business and compliance records; and</li>
                <li>meet legal, tax, fraud-prevention, and dispute-resolution requirements.</li>
              </ul>
              <div className={`${proseBody} mt-4`}>
                <p>
                  Retention periods may vary depending on the type of data, the stage of the process, and any legal
                  obligations that apply.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>9. Your rights</h2>
              <div className={proseBody}>
                <p>Subject to applicable law, you may have the right to:</p>
              </div>
              <ul className={`${proseList} mt-4`}>
                <li>request access to your personal data;</li>
                <li>request correction of inaccurate data;</li>
                <li>request deletion of your data in certain circumstances;</li>
                <li>request restriction of processing in certain circumstances;</li>
                <li>object to certain processing carried out on the basis of legitimate interests;</li>
                <li>withdraw consent where we rely on consent; and</li>
                <li>request data portability where applicable.</li>
              </ul>
              <div className={`${proseBody} mt-4`}>
                <p>
                  To exercise any of these rights, contact us at{" "}
                  <a href="mailto:privacy@replink.co.uk" className="text-blue-700 underline transition hover:text-blue-900">
                    privacy@replink.co.uk
                  </a>
                  .
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>10. Cookies and similar technologies</h2>
              <div className={proseBody}>
                <p>
                  We use cookies and similar technologies to operate the website and, where applicable, to understand
                  website usage and improve performance.
                </p>
                <p>
                  You can find more information in our{" "}
                  <a href="/cookies" className="text-blue-700 underline transition hover:text-blue-900">
                    Cookie Policy
                  </a>
                  .
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>11. Data security</h2>
              <div className={proseBody}>
                <p>
                  We take reasonable technical and organisational measures to help protect personal data against
                  unauthorised access, loss, misuse, or disclosure.
                </p>
                <p>However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.</p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>12. Third-party links</h2>
              <div className={proseBody}>
                <p>Our website may contain links to third-party websites or services.</p>
                <p>We are not responsible for the privacy practices of third-party websites, and you should review their policies separately.</p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>13. Changes to this Privacy Policy</h2>
              <div className={proseBody}>
                <p>We may update this Privacy Policy from time to time.</p>
                <p>The latest version will always be posted on this page with the updated date shown at the top.</p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>14. Complaints and contact</h2>
              <div className={proseBody}>
                <p>If you have questions about this Privacy Policy or how we handle personal data, contact:</p>
                <p>
                  <a href="mailto:privacy@replink.co.uk" className="text-blue-700 underline transition hover:text-blue-900">
                    privacy@replink.co.uk
                  </a>
                </p>
                <p>
                  You also have the right to make a complaint to the Information Commissioner&rsquo;s Office (ICO) if you
                  believe your personal data has been handled unlawfully.
                </p>
              </div>
            </section>

          </div>

        </div>

      </div>
    </section>
  );
}
