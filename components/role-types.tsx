const forItems = [
  "People who are open to a formal, contract-based arrangement",
  "People comfortable completing a one-time identity verification step",
  "People who want a clear process before making a decision",
  "People looking for a fixed annual payment rather than a job or commission role",
];

export default function WhoThisIsFor() {
  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-[1100px] px-6 py-24 md:py-32">

        <div className="mb-14 border-t border-gray-200 pt-12">
          <h2 className="max-w-sm text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Who this is for
          </h2>
        </div>

        <div className="max-w-2xl">
          <ul className="space-y-0">
            {forItems.map((item) => (
              <li key={item} className="flex items-start gap-4 border-t border-gray-200 py-5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                <span className="text-base font-medium text-gray-900 md:text-[15px]">{item}</span>
              </li>
            ))}
            <li className="border-t border-gray-200" />
          </ul>

          <p className="mt-8 text-base leading-relaxed text-gray-500 md:text-[15px]">
            If you are looking for instant approval, anonymous sign-up, or a vague cash offer with no structure, this is not the right fit.
          </p>
        </div>

      </div>
    </section>
  );
}
