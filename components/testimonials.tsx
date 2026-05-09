const points = [
  "A clear explanation before commitment",
  "Written documentation before onboarding continues",
  "A structured process rather than an informal arrangement",
  "Defined payment terms explained in advance",
];

export default function ProofSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1100px] px-6 py-24 md:py-32">

        <div className="mb-16 border-t border-gray-200 pt-12">
          <h2 className="max-w-sm text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Why people move forward
          </h2>
        </div>

        <div className="max-w-2xl">
          <p className="mb-10 text-base leading-relaxed text-gray-500 md:text-[15px]">
            People usually move forward when three things are clear: what the role is, how the process works,
            and what protections are in place.
          </p>
          <ul className="space-y-0">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-4 border-t border-gray-200 py-5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                <span className="text-base font-medium text-gray-900 md:text-[15px]">{point}</span>
              </li>
            ))}
            <li className="border-t border-gray-200" />
          </ul>
        </div>

      </div>
    </section>
  );
}
