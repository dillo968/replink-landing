import Logo from "./logo";

export default function Footer({ border = false }: { border?: boolean }) {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-[1100px] px-6">

        <div className="grid grid-cols-1 gap-10 border-t border-gray-200 py-12 sm:grid-cols-2 md:grid-cols-[1fr_180px_180px] md:gap-12">

          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-400">
              RepLink connects UK residents with international ecommerce sellers through a structured, contract-based arrangement.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
              Navigate
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a className="text-gray-500 transition hover:text-gray-900" href="/#how-it-works">
                  How It Works
                </a>
              </li>
              <li>
                <a className="text-gray-500 transition hover:text-gray-900" href="/#what-you-earn">
                  What You Receive
                </a>
              </li>
              <li>
                <a className="text-gray-500 transition hover:text-gray-900" href="/#faq">
                  FAQ
                </a>
              </li>
              <li>
                <a className="text-gray-500 transition hover:text-gray-900" href="/apply">
                  Check Eligibility
                </a>
              </li>
              <li>
                <a className="text-gray-500 transition hover:text-gray-900" href="mailto:hello@replink.co.uk">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
              Legal
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a className="text-gray-500 transition hover:text-gray-900" href="/privacy-policy">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a className="text-gray-500 transition hover:text-gray-900" href="/terms">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a className="text-gray-500 transition hover:text-gray-900" href="/cookies">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-100 pb-8 pt-6">
          <div className="flex flex-col gap-1 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; 2025 RepLink. All rights reserved.</p>
            <p>Registered in England &amp; Wales</p>
          </div>
          <p className="mt-2 text-xs text-gray-400">
            RepLink is a trading name registered in the United Kingdom. This website does not constitute financial or legal advice.
            Nominee director arrangements are entered into at the individual&apos;s own discretion.
          </p>
        </div>

      </div>
    </footer>
  );
}
