import Image from "next/image";
import Link from "next/link";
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
  {
    number: "04",
    title: "Attention to detail",
    description:
      "We value precision in every aspect of our work, ensuring each element contributes to a finished result we can stand behind.",
  },
];

export default function IntroSection() {
  return (
    <section
      id="about"
      aria-labelledby="intro-heading"
      className="relative overflow-hidden bg-[#f7f6f2] py-10 text-[#172b3a] sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* HEADER */}
        <div className="mb-8 max-w-2xl">

          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-[#b68a43]" />

            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a47d37]">
              Discover Makyn
            </span>
          </div>

          <h2
            id="intro-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-[#172b3a] sm:text-4xl"
          >
            More Than Construction.
            <span className="block text-[#a47d37]">
              A Lasting Legacy.
            </span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#172b3a]/70 sm:text-base">
            At Makyn Construction Company Limited, we believe
            exceptional construction begins with a clear vision,
            grows through trust, and stands the test of time.
            From building construction and renovations to
            architectural finishing works, we bring together
            thoughtful planning, skilled workmanship and
            attention to every detail.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

          {/* IMAGE */}
          <div className="min-w-0">

            <div className="group relative aspect-[5/3] overflow-hidden rounded-xl bg-[#e5e0d7]">

              <Image
                src="/images/Makynco/IMG-20261113-WA0010.jpg"
                alt="Construction project by Makyn Construction Company Limited"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#101f2b]/75 via-transparent to-[#101f2b]/10" />

              {/* Image label */}
              <div className="absolute bottom-4 left-4">
                <div className="flex items-center gap-2.5 rounded-lg border border-white/40 bg-[#172b3a]/95 px-3 py-2.5 shadow-lg backdrop-blur-sm">

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dfba77]/15">
                    <span className="h-2 w-2 rounded-full bg-[#dfba77]" />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-white">
                      Makyn Construction
                    </p>
                    <p className="text-[10px] text-white/65">
                      Building with purpose
                    </p>
                  </div>
                </div>
              </div>

              {/* Image statement */}
              <div className="absolute bottom-5 right-5 hidden max-w-[55%] text-right sm:block">
                <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#dfba77]">
                  Our philosophy
                </p>
                <h3 className="mt-1 font-serif text-xl text-white lg:text-2xl">
                  Built to endure.
                </h3>
              </div>

            </div>

            {/* IMAGE CAPTION */}
            <div className="mt-3 flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.16em] text-[#172b3a]/45">
              <span>Construction excellence</span>
              <span>Kenya</span>
            </div>

          </div>

          {/* COMPANY INFORMATION */}
          <div className="min-w-0">

            <div className="mb-5">

              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a47d37]">
                What Defines Us
              </span>

              <h3 className="mt-2 text-xl font-bold leading-snug text-[#172b3a] sm:text-2xl">
                The principles behind every project.
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#172b3a]/65">
                Every project represents a responsibility to deliver
                quality, build trust and create results that stand
                the test of time.
              </p>

            </div>

            {/* PRINCIPLE CARDS */}
            <div className="grid grid-cols-2 gap-2.5">

              {strengths.map((strength) => (
                <article
                  key={strength.number}
                  className="group rounded-lg border border-[#172b3a]/10 bg-white p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b68a43]/50 hover:shadow-md"
                >

                  <span className="mb-2 block font-serif text-sm text-[#b68a43]">
                    {strength.number}
                  </span>

                  <h4 className="text-xs font-bold text-[#172b3a] sm:text-sm">
                    {strength.title}
                  </h4>

                  <p className="mt-1 text-[11px] leading-5 text-[#172b3a]/60 sm:text-xs">
                    {strength.description}
                  </p>

                </article>
              ))}

            </div>

            {/* CALL TO ACTION */}
            <div className="hidden mt-5 flex flex-wrap items-center gap-4">

              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#172b3a] px-5 py-3 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#a47d37] sm:text-sm"
              >
                Explore Our Expertise

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#172b3a] transition-colors hover:text-[#a47d37] sm:text-sm"
              >
                Get in Touch
              </Link>

            </div>

            {/* TRUST STATEMENT */}
            <div className="mt-4 flex items-center gap-2 text-[10px] text-[#172b3a]/55">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b68a43]" />
              Building excellence across Kenya.
            </div>

          </div>
        </div>

        {/* COMPANY SIGNATURE */}
        <div className="mt-9 flex items-center justify-between gap-3 border-t border-[#172b3a]/15 pt-5">

          <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#172b3a]/45">
            Makyn Construction Company Limited
          </span>

          <span className="font-serif text-xs italic text-[#a47d37]">
            Building with purpose.
          </span>

        </div>

      </div>
    </section>
  );
}