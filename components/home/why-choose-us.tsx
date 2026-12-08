
import Image from "next/image";
import type { ReactNode } from "react";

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
    image: "/images/tolast.jpg",
    alt: "Construction hard hat at a building site",
    icon: "building",
  },
  {
    number: "02",
    title: "A Clear Process",
    description:
      "From planning to completion, we keep your project on track.",
    image: "/images/process.webp",
    alt: "Architectural drawings and measuring tools",
    icon: "calendar",
  },
  {
    number: "03",
    title: "Your Vision First",
    description:
      "Your goals guide every decision, from the first meeting to the final details.",
    image: "/images/visionfirst.webp",
    alt: "Business partners shaking hands",
    icon: "people",
  },
  {
    number: "04",
    title: "Solutions That Fit",
    description:
      "From new builds to renovations, we tailor solutions to your needs.",
    image: "/images/solutionsfit.jpeg",
    alt: "Modern completed residential interior",
    icon: "settings",
  },
];

function LineIcon({
  type,
  className = "",
}: {
  type: Reason["icon"];
  className?: string;
}) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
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

function ArrowRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="relative overflow-hidden bg-[#f7f5f0] px-5 pb-34 text-[#172b3a]"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section introduction */}
        <div className="mb-9 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
          <div>
            <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a77b36]">
              Why Choose Makyn
            </span>

            <h2
              id="why-choose-us-heading"
              className="font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.04em] sm:text-4xl lg:text-[2.8rem]"
            >
              Built on trust. Defined by quality.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-[#172b3a]/65">
            Good construction takes experience, skill and a team committed to
            getting every detail right.
          </p>
        </div>

        {/* Main composition */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[0.88fr_1.12fr]">
          {/* Featured image */}
          <div className="group relative min-h-[310px] overflow-hidden bg-[#172b3a] sm:min-h-[350px] lg:min-h-[390px]">
            <Image
              src="/images/Makynco/IMG-20261113-WA0069.jpg"
              alt="Modern building under construction"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 38vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#101f2b]/90 via-[#101f2b]/15 to-[#101f2b]/10" />

            <div className="absolute inset-4 border border-white/20" />

            <div className="absolute inset-x-8 top-8 flex items-center justify-between">
              <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-white/80">
                Our Promise
              </span>
              <span className="h-px w-10 bg-[#dfba77]" />
            </div>

            <div className="absolute inset-x-8 bottom-8">
              <span className="mb-3 block text-[10px] uppercase tracking-[0.2em] text-[#dfba77]">
                Your trusted construction partner
              </span>

              <h3 className="max-w-sm font-serif text-2xl leading-tight font-medium tracking-[-0.025em] text-white sm:text-3xl">
                We build more than structures. We build confidence.
              </h3>
            </div>
          </div>

          {/* Four individual benefit cards */}
          <div className="mt-0 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-0">
            {/* Card 01 — dark architectural feature */}
            <article className="group relative flex min-h-[148px] flex-col justify-between overflow-hidden bg-[#172b3a] p-5 text-white transition-colors duration-300 hover:bg-[#203b4d]">
              <div className="flex items-start justify-between">
                <div className="flex h-9 w-9 items-center justify-center border border-white/20 text-[#dfba77]">
                  <LineIcon type="building" />
                </div>
                <span className="font-serif text-2xl font-light text-white/25">
                  01
                </span>
              </div>

              <div className="mt-5">
                <h3 className="font-serif text-sm font-semibold leading-snug sm:text-[15px]">
                  Built to Last
                </h3>
                <p className="mt-1.5 max-w-[260px] text-[13px] leading-[1.55] text-white/65">
                  We focus on lasting quality with precise workmanship and
                  durable materials.
                </p>
              </div>

              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#dfba77] transition-all duration-500 group-hover:w-full" />

              <div className="hidden relative w-[88px] shrink-0 overflow-hidden sm:w-[95px]">
                <Image
                  src="/images/tolast.jpg"
                  alt="Construction hard hat at a building site"
                  fill
                  className="object-cover"
                  sizes="95px"
                />
              </div>
            </article>

            {/* Card 02 — clean editorial layout */}
            <article className="group relative flex min-h-[148px] flex-col justify-between overflow-hidden border border-[#172b3a]/10 bg-white p-5 transition-all duration-300 hover:border-[#c99a45]/60">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a77b36]">
                  The Method
                </span>
                <span className="font-serif text-2xl font-light text-[#172b3a]/20">
                  02
                </span>
              </div>

              <div className="mt-4 flex items-start gap-3">
                <div className="mt-0.5 shrink-0 text-[#a77b36]">
                  <LineIcon type="calendar" />
                </div>

                <div>
                  <h3 className="font-serif text-sm font-semibold leading-snug text-[#172b3a] sm:text-[15px]">
                    A Clear Process
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#172b3a]/65">
                    From planning to completion, we keep your project on track.
                  </p>
                </div>
              </div>

              <div className="mt-4 h-px w-full bg-[#172b3a]/10 transition-colors group-hover:bg-[#c99a45]" />

              <div className="hidden relative w-[88px] shrink-0 overflow-hidden sm:w-[95px]">
                <Image
                  src="/images/process.webp"
                  alt="Architectural drawings and measuring tools"
                  fill
                  className="object-cover"
                  sizes="95px"
                />
              </div>
            </article>

            {/* Card 03 — large editorial number */}
            <article className="group relative flex min-h-[148px] flex-col justify-between overflow-hidden border border-[#172b3a]/10 bg-[#eeeae1] p-5 transition-colors duration-300 hover:bg-[#e9e2d5]">
              <div className="flex items-center justify-between">
                <div className="text-[#a77b36]">
                  <LineIcon type="people" />
                </div>
                <span className="font-serif text-3xl font-light tracking-[-0.06em] text-[#172b3a]/20">
                  03
                </span>
              </div>

              <div className="mt-4">
                <h3 className="font-serif text-sm font-semibold leading-snug text-[#172b3a] sm:text-[15px]">
                  Your Vision First
                </h3>
                <p className="mt-1.5 max-w-[280px] text-[13px] leading-[1.55] text-[#172b3a]/65">
                  Your goals guide every decision, from the first meeting to
                  the final details.
                </p>
              </div>

              <div className="absolute bottom-0 right-0 h-12 w-12 border-b border-r border-[#c99a45]/50 transition-all duration-300 group-hover:h-16 group-hover:w-16" />

              <div className="hidden relative w-[88px] shrink-0 overflow-hidden sm:w-[95px]">
                <Image
                  src="/images/visionfirst.webp"
                  alt="Business partners shaking hands"
                  fill
                  className="object-cover"
                  sizes="95px"
                />
              </div>
            </article>

            {/* Card 04 — structured service layout */}
            <article className="group relative flex min-h-[148px] flex-col justify-between overflow-hidden border border-[#172b3a]/10 bg-white p-5 transition-all duration-300 hover:border-[#c99a45]/60">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a77b36]">
                  Our Expertise
                </span>
                <span className="font-serif text-2xl font-light text-[#172b3a]/20">
                  04
                </span>
              </div>

              <div className="mt-4">
                <div className="mb-2 text-[#a77b36]">
                  <LineIcon type="settings" />
                </div>

                <h3 className="font-serif text-sm font-semibold leading-snug text-[#172b3a] sm:text-[15px]">
                  Solutions That Fit
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-[#172b3a]/65">
                  From new builds to renovations, we tailor solutions to your
                  needs.
                </p>
              </div>

              <div className="mt-3 flex items-center justify-end text-[#a77b36] transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight />
              </div>

              <div className="hidden relative w-[88px] shrink-0 overflow-hidden sm:w-[95px]">
                <Image
                  src="/images/solutionsfit.jpeg"
                  alt="Modern completed residential interior"
                  fill
                  className="object-cover"
                  sizes="95px"
                />
              </div>
            </article>
          </div>
        </div>

        {/* Original signature element — intentionally remains hidden */}
        <div className="hidden mt-5 flex items-center gap-3">
          <span className="h-px w-10 bg-[#c99a45]" />
          <span className="text-xs uppercase tracking-[0.2em] text-[#172b3a]/50">
            Makyn Construction Company Limited
          </span>
        </div>
      </div>
    </section>
  );
}
