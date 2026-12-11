
import Image from "next/image";

const strengths = [
  {
    number: "01",
    title: "Quality first",
    description: "Care in every detail.",
  },
  {
    number: "02",
    title: "Built on trust",
    description: "Honest, clear communication.",
  },
  {
    number: "03",
    title: "Made to last",
    description: "Workmanship with purpose.",
  },
];

export default function IntroSection() {
  return (
    <section
      id="about"
      aria-labelledby="intro-heading"
      className="bg-[#f7f6f2] px-5 py-12 text-[#172b3a] sm:px-8 sm:py-14 lg:px-12 lg:py-[4.5rem]"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-7 flex items-center gap-3">
          <span className="h-px w-8 bg-[#c99a45]" />
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#a47d37]">
            Who we are
          </p>
          <span className="text-[10px] font-medium tracking-widest text-[#172b3a]/35">
            / 01
          </span>
        </div>

        {/* Main composition */}
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.92fr] lg:gap-14">

          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#e8e3d9]">
              <Image
                src="/images/Makynco/IMG-20261113-WA0000.jpg"
                alt="Construction project by Makyn Construction Company Limited"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.035]"
              />
            </div>

            {/* Image identification */}
            <div className="absolute bottom-0 left-0 bg-[#172b3a] px-4 py-3 sm:px-5">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#dfba77]">
                MAKYN CONSTRUCTION
              </p>
              <p className="mt-1 font-serif text-sm text-white">
                Built with purpose.
              </p>
            </div>

            <span
              aria-hidden="true"
              className="absolute -bottom-2 -right-2 -z-0 h-14 w-14 border-b border-r border-[#c99a45]"
            />
          </div>

          {/* Company story */}
          <div className="relative">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#a47d37]">
              Your trusted construction partner
            </p>

            <h2
              id="intro-heading"
              className="max-w-xl font-serif text-[2.15rem] leading-[1.08] font-semibold tracking-[-0.045em] sm:text-4xl lg:text-[2.85rem]"
            >
              We build more than structures.
              <span className="mt-1 block font-normal italic text-[#b4873d]">
                We build confidence.
              </span>
            </h2>

            <div className="my-5 h-px w-12 bg-[#c99a45]" />

            <div className="max-w-xl space-y-3 text-[13px] leading-[1.8] text-[#172b3a]/70 sm:text-sm">
              <p>
                Makyn Construction Company Limited is a construction
                company in Kenya committed to delivering quality
                building projects and dependable construction solutions.
              </p>

              <p>
                From residential and commercial building construction
                to renovations, masonry, carpentry, roofing and finishing
                works, we combine careful planning, skilled workmanship
                and attention to detail to bring our clients' projects
                to life.
              </p>
            </div>
          </div>
        </div>

        {/* Values strip */}
        <div className="mt-9 grid grid-cols-3 border-y border-[#172b3a]/15">
          {strengths.map((strength, index) => (
            <div
              key={strength.number}
              className={`py-4 pr-2 sm:py-5 sm:pr-5 ${
                index > 0
                  ? "border-l border-[#172b3a]/15 pl-3 sm:pl-6"
                  : ""
              }`}
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="text-[9px] font-bold tracking-widest text-[#b4873d]">
                  {strength.number}
                </span>
                <span className="h-px w-4 bg-[#c99a45]/60" />
              </div>

              <h3 className="text-[11px] font-semibold sm:text-sm">
                {strength.title}
              </h3>

              <p className="mt-1 text-[9px] leading-relaxed text-[#172b3a]/55 sm:text-xs">
                {strength.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
