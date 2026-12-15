
import Image from "next/image";

type Reason = {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: "building" | "calendar" | "people" | "settings";
};

const reasons: Reason[] = [
  {
    number: "01",
    title: "Built to Last",
    description:
      "We focus on lasting quality with precise workmanship and durable materials.",
    image: "/images/Makynco/IMG-20261113-WA0002.jpg",
    alt: "Construction hard hat at a building site",
    icon: "building",
  },
  {
    number: "02",
    title: "A Clear Process",
    description:
      "From planning to completion, we keep your project on track.",
    image: "/images/Makynco/IMG-20261113-WA0021.jpg",
    alt: "Architectural drawings and measuring tools",
    icon: "calendar",
  },
  {
    number: "03",
    title: "Your Vision First",
    description:
      "Your goals guide every decision, from the first meeting to the final details.",
    image: "/images/Makynco/IMG-20261113-WA0000.jpg",
    alt: "Business partners shaking hands",
    icon: "people",
  },
  {
    number: "04",
    title: "Solutions That Fit",
    description:
      "From new builds to renovations, we tailor solutions to your needs.",
    image: "/images/Makyncom/IMG-20261210-WA0002.jpg",
    alt: "Modern completed residential interior",
    icon: "settings",
  },
];

function LineIcon({ type }: { type: Reason["icon"] }) {
  const common = {
    width: 19,
    height: 19,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (type) {
    case "building":
      return (
        <svg {...common}>
          <path d="M3 21h18M5 21V7l7-4 7 4v14" />
          <path d="M9 21v-5h6v5M9 9h.01M15 9h.01M9 12h.01M15 12h.01" />
        </svg>
      );

    case "calendar":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18M8 14h2M14 14h2M8 17h2" />
        </svg>
      );

    case "people":
      return (
        <svg {...common}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="10" cy="7" r="4" />
          <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );

    case "settings":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" />
        </svg>
      );
  }
}

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="bg-[#f7f5f0] px-5 py-10 text-[#172b3a] sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section heading */}
        <div className="mb-7 flex flex-col justify-between gap-3 sm:mb-8 md:flex-row md:items-end">
          <div>
            <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.24em] text-[#a77b36]">
              Why Choose Makyn
            </span>

            <h2
              id="why-choose-us-heading"
              className="font-serif text-[27px] leading-[1.12] font-semibold tracking-[-0.04em] sm:text-3xl lg:text-[2.5rem]"
            >
              Built on trust. Defined by quality.
            </h2>
          </div>

          <p className="max-w-md text-[13px] leading-[1.7] text-[#172b3a]/65 md:max-w-[350px]">
            Good construction takes experience, skill and a team committed to
            getting every detail right.
          </p>
        </div>

        {/* Main composition */}
        <div className="grid gap-3 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Featured image */}
          <div className="group relative min-h-[245px] overflow-hidden bg-[#172b3a] sm:min-h-[290px] lg:min-h-[390px]">
            <Image
              src="/images/Makynco/IMG-20261113-WA0010.jpg"
              alt="Modern building under construction"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#101f2b]/90 via-[#101f2b]/15 to-transparent" />

            <div className="absolute inset-3 border border-white/20 sm:inset-4" />

            <div className="absolute inset-x-7 top-7 flex items-center justify-between sm:inset-x-8">
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/85">
                Our Promise
              </span>
              <span className="h-px w-9 bg-[#dfba77]" />
            </div>

            <div className="absolute inset-x-7 bottom-7 sm:inset-x-8 sm:bottom-8">
              <span className="mb-2 block text-[9px] font-medium uppercase tracking-[0.2em] text-[#dfba77]">
                Your trusted construction partner
              </span>

              <h3 className="max-w-sm font-serif text-2xl leading-[1.15] font-medium tracking-[-0.025em] text-white sm:text-3xl">
                We build more than structures. We build confidence.
              </h3>
            </div>
          </div>

          {/* Four consistent benefit cards */}
          <div className="grid grid-cols-2 gap-3">
            {reasons.map((reason) => (
              <article
                key={reason.number}
                className="group overflow-hidden border border-[#172b3a]/[0.08] bg-white transition-all duration-300 hover:border-[#c99a45]/50 hover:shadow-[0_8px_25px_rgba(23,43,58,0.06)]"
              >
                {/* Card photograph */}
                <div className="relative h-[100px] overflow-hidden bg-[#e9e5dc] sm:h-[125px] lg:h-[145px]">
                  <Image
                    src={reason.image}
                    alt={reason.alt}
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 45vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101f2b]/35 to-transparent" />

                  <span className="absolute right-3 top-3 font-serif text-xl font-light text-white drop-shadow">
                    {reason.number}
                  </span>
                </div>

                {/* Card content */}
                <div className="flex min-h-[139px] flex-col p-3.5 sm:min-h-[145px] sm:p-4">
                  <div className="mb-2 flex h-7 w-7 items-center justify-center border border-[#c99a45]/35 text-[#a77b36]">
                    <LineIcon type={reason.icon} />
                  </div>

                  <h3 className="font-serif text-[13px] leading-snug font-semibold text-[#172b3a] sm:text-[15px]">
                    {reason.title}
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-[1.6] text-[#172b3a]/65 sm:text-xs">
                    {reason.description}
                  </p>

                  <div className="mt-auto pt-3">
                    <div className="h-px w-8 bg-[#c99a45] transition-all duration-500 group-hover:w-full" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Brand signature */}
        <div className="mt-5 flex items-center gap-3">
          <span className="h-px w-8 bg-[#c99a45]" />
          <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#172b3a]/45">
            Makyn Construction Company Limited
          </span>
        </div>
      </div>
    </section>
  );
}
