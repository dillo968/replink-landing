import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Cookie Policy — RepLink",
  description: "How RepLink uses cookies and similar technologies on replink.co.uk.",
};

const sectionH = "mb-4 text-lg font-semibold text-gray-900";
const subH = "mb-3 text-base font-semibold text-gray-900 md:text-[15px]";
const proseBody = "space-y-4 text-base leading-relaxed text-gray-600 md:text-[15px]";
const proseList =
  "list-disc space-y-2.5 pl-6 text-base leading-relaxed text-gray-600 marker:text-gray-400 md:text-[15px]";

export default function CookiePolicyPage() {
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
              Cookie Policy
            </h1>
            <p className="mt-3 text-sm text-gray-400">Last updated: 9th December 2025</p>
          </div>

          <div className="mt-14 space-y-12">

            <section>
              <h2 className={sectionH}>1. About this Cookie Policy</h2>
              <div className={proseBody}>
                <p>
                  This Cookie Policy explains how Replink Services trading as Replink (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;)
                  uses cookies and similar technologies on www.replink.co.uk.
                </p>
                <p>
                  This policy should be read together with our{" "}
                  <a href="/privacy-policy" className="text-blue-700 underline transition hover:text-blue-900">
                    Privacy Policy
                  </a>
                  .
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>2. What are cookies and similar technologies?</h2>
              <div className={proseBody}>
                <p>Cookies are small text files placed on your device when you visit a website.</p>
                <p>
                  We may also use similar technologies such as pixels, tags, scripts, local storage, and other tools that
                  store or access information on your device.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>3. Why we use cookies</h2>
              <div className={proseBody}>
                <p>We use cookies and similar technologies to:</p>
              </div>
              <ul className={`${proseList} mt-4`}>
                <li>make the Website function properly;</li>
                <li>remember preferences or settings where applicable;</li>
                <li>understand how visitors use the Website;</li>
                <li>improve performance and user experience; and</li>
                <li>measure the effectiveness of communications or advertising, where applicable and permitted.</li>
              </ul>
            </section>

            <section>
              <h2 className={sectionH}>4. Types of cookies we may use</h2>

              <div className="mt-2 space-y-8">
                <div>
                  <h3 className={subH}>a) Strictly necessary cookies</h3>
                  <div className={proseBody}>
                    <p>These cookies are essential for the operation, security, and basic functionality of the Website.</p>
                    <p>They do not require consent where they are genuinely necessary.</p>
                  </div>
                </div>

                <div>
                  <h3 className={subH}>b) Preference or functionality cookies</h3>
                  <div className={proseBody}>
                    <p>These cookies help remember choices or improve convenience features.</p>
                    <p>Where required by law, we will ask for your consent before using them.</p>
                  </div>
                </div>

                <div>
                  <h3 className={subH}>c) Analytics or performance cookies</h3>
                  <div className={proseBody}>
                    <p>
                      These cookies help us understand how visitors use the Website so we can improve performance and
                      usability.
                    </p>
                    <p>We will ask for your consent before placing these cookies where required.</p>
                  </div>
                </div>

                <div>
                  <h3 className={subH}>d) Marketing or targeting cookies</h3>
                  <div className={proseBody}>
                    <p>These cookies may be used to measure campaigns or support marketing activity.</p>
                    <p>We will ask for your consent before placing these cookies where required.</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>5. Consent choices</h2>
              <div className={proseBody}>
                <p>When you first visit our Website, you may be shown a cookie banner or preference tool.</p>
                <p>
                  Where required, non-essential cookies and similar technologies will only be used after you give consent.
                </p>
                <p>
                  You can choose to accept or reject non-essential cookies, and you can update your preferences later by
                  adjusting your browser settings or contacting us at{" "}
                  <a href="mailto:privacy@replink.co.uk" className="text-blue-700 underline transition hover:text-blue-900">
                    privacy@replink.co.uk
                  </a>
                  .
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>6. Managing cookies</h2>
              <div className={proseBody}>
                <p>You can also control cookies through your browser settings.</p>
                <p>Please note that disabling strictly necessary cookies may affect how the Website functions.</p>
                <p>Browser help pages are usually available through your browser provider.</p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>7. Third-party cookies</h2>
              <div className={proseBody}>
                <p>
                  Some cookies or similar technologies may be set by third-party services we use, such as analytics, form,
                  advertising, hosting, or embedded content providers.
                </p>
                <p>
                  Where relevant, these third parties may process data in accordance with their own privacy and cookie
                  policies.
                </p>
              </div>
            </section>

            <section>
              <h2 className={sectionH}>8. Changes to this Cookie Policy</h2>
              <div className={proseBody}>
                <p>We may update this Cookie Policy from time to time.</p>
                <p>The latest version will always be posted on this page with the updated date shown at the top.</p>
              </div>
            </section>

          </div>

        </div>

      </div>
    </section>
  );
}
