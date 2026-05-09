export default function FinalCta() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1100px] px-6 pb-24 md:pb-32">
        <div className="border-t border-gray-200 pt-12">
          <div className="rounded-lg border border-gray-200 bg-gray-50 px-8 py-10 md:px-12 md:py-14">

            <h2 className="mb-4 max-w-sm text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              See if you qualify in under a minute
            </h2>
            <p className="mb-8 max-w-md text-base leading-relaxed text-gray-500 md:text-[15px]">
              Answer a few quick questions on the next step and we&apos;ll review whether this role may be a fit for you.
            </p>

            <a
              href="/apply"
              className="inline-flex h-12 w-full items-center justify-center rounded bg-blue-700 px-8 text-[15px] font-medium text-white transition hover:bg-blue-800 sm:w-auto"
            >
              Start Eligibility Check
            </a>

            <p className="mt-4 text-[15px] text-gray-400 md:text-sm">
              Takes around 60 seconds. No fee to apply.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}
