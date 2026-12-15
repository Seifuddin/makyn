
const stats = [
  {
    number: "20+",
    label: "Projects Completed",
    description: "From initial plans to completed structures.",
    index: "01",
  },
  {
    number: "10+",
    label: "Years of Experience",
    description: "Knowledge shaped through construction work.",
    index: "02",
  },
  {
    number: "20+",
    label: "Happy Clients",
    description: "Built on trust and lasting relationships.",
    index: "03",
  },
  {
    number: "100%",
    label: "Commitment to Quality",
    description: "Attention to detail at every stage.",
    index: "04",
  },
];

export default function StatsCounter() {
  return (
    <section
      aria-label="Makyn company statistics"
      className="relative overflow-hidden bg-[#172b3a] px-5 py-7 text-white sm:px-8 sm:py-9 lg:px-12 lg:py-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Editorial heading */}
        <div className="mb-5 flex flex-col justify-between gap-3 border-b border-white/15 pb-4 sm:flex-row sm:items-end lg:mb-6 lg:pb-5">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="text-[9px] font-semibold tracking-[0.2em] text-[#d5b16b]">
                01 / 04
              </span>
              <span className="h-px w-7 bg-[#c99a45]" />
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/55">
                The Makyn Difference
              </p>
            </div>

            <h2 className="max-w-2xl font-serif text-[clamp(1.8rem,3.5vw,2.8rem)] font-medium leading-[1.05] tracking-[-0.04em]">
              Experience you can{" "}
              <span className="font-normal italic text-[#d5b16b]">
                build on.
              </span>
            </h2>
          </div>

          <div className="max-w-xs sm:pb-1 sm:text-right">
            <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#d5b16b]">
              Our track record
            </span>
            <p className="text-[11px] leading-[1.6] text-white/55">
              A record of dependable workmanship, lasting relationships
              and an unwavering commitment to quality.
            </p>
          </div>
        </div>

        {/* Statistics panel */}
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <article
              key={stat.index}
              className={`group relative flex min-w-0 flex-col px-3 py-3 transition-colors duration-300 hover:bg-white/[0.035] sm:px-5 sm:py-4 lg:px-6 lg:py-3 ${
                index % 2 !== 0
                  ? "border-l border-white/10"
                  : ""
              } ${
                index >= 2
                  ? "border-t border-white/10 lg:border-t-0"
                  : ""
              } ${
                index > 0
                  ? "lg:border-l lg:border-white/10"
                  : ""
              }`}
            >
              {/* Index and accent */}
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[8px] font-medium tracking-[0.2em] text-white/40">
                  {stat.index}
                </span>

                <span className="h-1.5 w-1.5 rotate-45 border border-[#c99a45] transition-all duration-300 group-hover:rotate-90 group-hover:bg-[#c99a45]" />
              </div>

              {/* Statistic */}
              <p className="font-serif text-[clamp(2rem,3.5vw,3rem)] font-medium leading-none tracking-[-0.045em] text-[#d5b16b] transition-transform duration-300 group-hover:translate-x-1">
                {stat.number}
              </p>

              {/* Label */}
              <h3 className="mt-2.5 text-[11px] font-semibold leading-4 tracking-[0.02em] text-white sm:text-[13px]">
                {stat.label}
              </h3>

              {/* Gold divider */}
              <div className="my-2 h-px w-7 bg-[#c99a45] transition-all duration-500 group-hover:w-12" />

              {/* Description */}
              <p className="max-w-[220px] text-[9px] leading-[1.6] text-white/50 sm:text-[10px]">
                {stat.description}
              </p>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-3 h-[2px] w-0 bg-[#c99a45] transition-all duration-500 group-hover:w-[calc(100%-24px)] sm:left-5 sm:group-hover:w-[calc(100%-40px)] lg:left-6 lg:group-hover:w-[calc(100%-48px)]" />
            </article>
          ))}
        </div>

        {/* Brand signature */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3">
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-5 bg-[#c99a45]" />
            <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-white/45">
              MAKYN CONSTRUCTION COMPANY LIMITED
            </p>
          </div>

          <p className="text-[8px] font-medium uppercase tracking-[0.16em] text-white/35">
            Built with purpose. Made to endure.
          </p>
        </div>

      </div>
    </section>
  );
}
