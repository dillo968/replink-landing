const stories = [
  {
    quote:
      "I had a lot of questions before I signed anything and the team answered every one clearly. The verification itself was straightforward, and payment arrived quickly after completion.",
    name: "Sarah M.",
    detail: "Part-time nurse, Leeds",
  },
  {
    quote:
      "What convinced me was how straightforward the agreement was. Everything was explained in plain English and nothing felt hidden.",
    name: "James T.",
    detail: "Retired, Birmingham",
  },
  {
    quote:
      "I was skeptical at first, but the process was explained properly, the agreement was clear, and everything happened as described.",
    name: "Priya K.",
    detail: "Freelance designer, London",
  },
];

export default function CustomerStories() {
  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-[1100px] px-6 py-24 md:py-32">

        <div className="mb-16 border-t border-gray-200 pt-12">
          <h2 className="max-w-md text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            What candidates have said
          </h2>
        </div>

        <div className="grid gap-14 md:grid-cols-3 md:gap-10">
          {stories.map(({ quote, name, detail }) => (
            <figure key={name}>
              <span
                className="mb-5 block h-px w-10 bg-blue-700/40"
                aria-hidden="true"
              />
              <blockquote>
                <p className="text-[17px] leading-relaxed text-gray-800 md:text-base">
                  &ldquo;{quote}&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-7">
                <p className="text-sm font-semibold text-gray-900">{name}</p>
                <p className="text-sm text-gray-500">{detail}</p>
              </figcaption>
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}
