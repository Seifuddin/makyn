
import Image from "next/image";
import {
  Building2,
  CalendarDays,
  Users,
  Settings,
} from "lucide-react";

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
  const iconClass = "h-[19px] w-[19px] stroke-[1.6]";

  switch (type) {
    case "building":
      return <Building2 className={iconClass} />;

    case "calendar":
      return <CalendarDays className={iconClass} />;

    case "people":
      return <Users className={iconClass} />;

    case "settings":
      return <Settings className={iconClass} />;
  }
}

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="bg-[#f7f6f2] px-5 py-12 text-[#172b3a] sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Section heading */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-8 md:flex-row md:items-end">
          <div>
            <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.24em] text-[#a47d37]">
              Why Choose Makyn
            </span>

            <h2
              id="why-choose-us-heading"
              className="text-[27px] font-bold leading-[1.12] tracking-[-0.04em] text-[#172b3a] sm:text-3xl lg:text-[2.5rem]"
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
          <div className="group relative min-h-[245px] overflow-hidden rounded-sm bg-[#172b3a] sm:min-h-[290px] lg:min-h-[390px]">
            <Image
              src="/images/Makynco/IMG-20261113-WA0010.jpg"
              alt="Modern building under construction"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#101f2b]/90 via-[#101f2b]/15 to-transparent" />

            {/* Image frame */}
            <div className="absolute inset-3 border border-white/25 transition-all duration-500 group-hover:inset-4 sm:inset-4" />

            {/* Top label */}
            <div className="absolute inset-x-7 top-7 flex items-center justify-between sm:inset-x-8">
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/85">
                Our Promise
              </span>

              <span className="h-px w-9 bg-[#dfba77]" />
            </div>

            {/* Image statement */}
            <div className="absolute inset-x-7 bottom-7 sm:inset-x-8 sm:bottom-8">
              <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#dfba77]">
                Your trusted construction partner
              </span>

              <h3 className="max-w-sm text-2xl font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-3xl">
                We build more than structures. We build confidence.
              </h3>
            </div>
          </div>

          {/* Four benefit cards */}
          <div className="grid grid-cols-2 gap-3">
            {reasons.map((reason) => (
              <article
                key={reason.number}
                className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#172b3a]/[0.08] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#c99a45]/50 hover:shadow-[0_12px_30px_rgba(23,43,58,0.09)]"
              >
                {/* Card photograph */}
                <div className="relative h-[100px] overflow-hidden bg-[#e9e5dc] sm:h-[125px] lg:h-[145px]">
                  <Image
                    src={reason.image}
                    alt={reason.alt}
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 45vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101f2b]/40 to-transparent" />

                  {/* Number */}
                  <span className="absolute right-3 top-3 text-xl font-light text-white drop-shadow-md">
                    {reason.number}
                  </span>

                  {/* Image accent */}
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#c99a45] transition-all duration-500 group-hover:w-full" />
                </div>

                {/* Card content */}
                <div className="flex min-h-[139px] flex-1 flex-col p-3.5 sm:min-h-[145px] sm:p-4">
                  {/* Icon */}
                  <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-sm border border-[#c99a45]/35 bg-[#c99a45]/[0.06] text-[#a47d37] transition-colors duration-300 group-hover:bg-[#172b3a] group-hover:text-[#dfba77]">
                    <LineIcon type={reason.icon} />
                  </div>

                  <h3 className="text-[13px] font-bold leading-snug text-[#172b3a] sm:text-[15px]">
                    {reason.title}
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-[1.6] text-[#172b3a]/65 sm:text-xs">
                    {reason.description}
                  </p>

                  {/* Bottom accent */}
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

          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#172b3a]/45">
            Makyn Construction Company Limited
          </span>
        </div>
      </div>
    </section>
  );
}
