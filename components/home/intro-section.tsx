
import Image from "next/image";
import ArrowIcon from "@/components/ui/arrow-icon";

const strengths = [
  {
    number: "01",
    title: "Quality without compromise",
    description:
      "We approach every detail with care, precision and a commitment to high standards.",
  },
  {
    number: "02",
    title: "Trust at every stage",
    description:
      "Clear communication, honest relationships and accountability throughout every project.",
  },
  {
    number: "03",
    title: "Built for the future",
    description:
      "We create lasting results through dependable workmanship and thoughtful execution.",
  },
];

export default function IntroSection() {
  return (
    <section
      id="about"
      aria-labelledby="intro-heading"
      className="overflow-hidden bg-[#f7f6f2] px-5 py-10 text-[#172b3a] sm:px-8 sm:py-12 lg:px-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Main introduction */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">

          {/* Editorial text */}
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-3">
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#b68a43]">
                01
              </span>
              <span className="h-px w-9 bg-[#b68a43]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#172b3a]/55">
                Discover Makyn
              </span>
            </div>

            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.19em] text-[#a47d37]">
              Your vision. Our commitment.
            </p>

            <h2
              id="intro-heading"
              className="max-w-[570px] font-serif text-[clamp(2.7rem,5vw,4.5rem)] leading-[0.99] font-medium tracking-[-0.05em]"
            >
              More than construction.
              <span className="mt-1 block italic text-[#a47d37]">
                A lasting legacy.
              </span>
            </h2>

            <div className="mt-6 max-w-[490px] border-l-2 border-[#c99a45] pl-4 sm:pl-5">
              <p className="text-[14px] leading-[1.8] text-[#172b3a]/80 sm:text-[15px]">
                At Makyn Construction Company Limited, we believe
                exceptional construction begins with a clear vision,
                grows through trust, and stands the test of time.
              </p>

              <p className="mt-3 text-[12px] leading-[1.8] text-[#172b3a]/60 sm:text-[13px]">
                From building construction and renovations to
                architectural finishing works, we bring together
                thoughtful planning, skilled workmanship and
                attention to every detail.
              </p>
            </div>

            <a
              href="/services"
              className="group mt-6 inline-flex items-center gap-4 border-b border-[#b68a43] pb-2 text-[9px] font-bold uppercase tracking-[0.17em] transition-colors duration-300 hover:text-[#a47d37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b68a43] focus-visible:ring-offset-4"
            >
              Explore our expertise
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </a>
          </div>

          {/* Architectural photograph */}
          <div className="lg:col-span-7">
            <div className="group relative aspect-[5/3] overflow-hidden bg-[#e5e0d7] sm:aspect-[16/9] lg:aspect-[1.48/1]">
              <Image
                src="/images/Makynco/IMG-20261113-WA0010.jpg"
                alt="Construction project by Makyn Construction Company Limited"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#101f2b]/75 via-transparent to-[#101f2b]/10" />

              {/* Image label */}
              <div className="absolute left-4 top-4 flex items-center gap-2 bg-[#172b3a] px-3 py-2.5 sm:left-6 sm:top-6 sm:px-4">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d4ad6b]" />
                <span className="text-[8px] font-semibold uppercase tracking-[0.17em] text-white">
                  Makyn Construction
                </span>
              </div>

              {/* Image statement */}
              <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
                <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#dfba77]">
                  Our philosophy
                </span>

                <h3 className="max-w-md font-serif text-xl leading-tight text-white sm:text-2xl lg:text-3xl">
                  Built with purpose. Made to endure.
                </h3>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.17em] text-[#172b3a]/45">
              <span>Construction excellence</span>
              <span>Kenya</span>
            </div>
          </div>
        </div>

        {/* Company principles */}
        <div className="mt-9 border-t border-[#172b3a]/15 pt-5 sm:mt-10 sm:pt-6">

          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#a47d37]">
                What defines us
              </p>
              <h3 className="font-serif text-xl tracking-[-0.025em] sm:text-2xl">
                The principles behind every project.
              </h3>
            </div>

            <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-[#172b3a]/40">
              The Makyn standard
            </span>
          </div>

          <div className="grid border-y border-[#172b3a]/10 sm:grid-cols-3 sm:divide-x sm:divide-[#172b3a]/10">
            {strengths.map((strength) => (
              <article
                key={strength.number}
                className="group grid grid-cols-[32px_1fr] gap-3 border-b border-[#172b3a]/10 py-4 last:border-b-0 sm:border-b-0 sm:px-5 sm:py-5 first:sm:pl-0 last:sm:pr-0"
              >
                <span className="pt-0.5 font-serif text-sm text-[#b68a43]">
                  {strength.number}
                </span>

                <div>
                  <h4 className="text-[12px] font-semibold tracking-[-0.01em] transition-colors duration-300 group-hover:text-[#a47d37] sm:text-[13px]">
                    {strength.title}
                  </h4>

                  <p className="mt-1.5 max-w-[310px] text-[11px] leading-[1.7] text-[#172b3a]/60 sm:text-xs">
                    {strength.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>

        {/* Company signature */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#172b3a]/40">
            Makyn Construction Company Limited
          </span>

          <span className="font-serif text-[11px] italic text-[#a47d37]">
            Building with purpose.
          </span>
        </div>

      </div>
    </section>
  );
}
