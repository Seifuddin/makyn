
import Image from "next/image";
import Link from "next/link";

const services = [
  "Building Construction",
  "Renovations & Remodelling",
  "Finishing Works",
];

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[#101f2b] text-[#f7f5f0]"
    >
      {/* Full-bleed background photograph */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/herro.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Consistent solid overlay — no gradients */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#101f2b]/70"
      />

      {/* Main composition */}
      <div className="relative mx-auto grid min-h-[470px] max-w-[1600px] grid-cols-1 items-center gap-10 px-5 py-14 sm:min-h-[500px] sm:px-8 sm:py-16 lg:min-h-[540px] lg:grid-cols-[1fr_300px] lg:gap-16 lg:px-16 lg:py-20">

        {/* Left: Brand message */}
        <div className="max-w-[760px]">

          {/* Brand eyebrow */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-[#bd9143]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#dfba77] sm:text-[11px]">
              Makyn Construction Company
            </span>
          </div>

          {/* Headline */}
          <h1
            id="hero-heading"
            className="max-w-[740px] font-serif text-[clamp(2.8rem,6.3vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.045em] text-[#f7f5f0] [text-wrap:balance]"
          >
            Building with
            <span className="block font-normal italic text-[#dfba77]">
              purpose.
            </span>
            <span className="mt-3 block max-w-[560px] text-[0.42em] font-normal leading-[1.25] tracking-[-0.015em] text-white/90">
              Creating structures that last.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-[490px] text-[13px] leading-[1.9] text-white/85 sm:text-[14px] sm:leading-7">
            Makyn Construction Company Limited delivers professional building
            construction, residential and commercial projects, renovations and
            finishing services across Kenya — with a commitment to quality
            workmanship and lasting value.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-row flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-4 border border-[#bd9143] bg-[#bd9143] px-5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#101f2b] transition-all duration-300 hover:border-[#dfba77] hover:bg-[#dfba77] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#101f2b] sm:px-6 sm:text-[11px]"
            >
              Start a Project
              <span
                aria-hidden="true"
                className="text-base transition-transform duration-300 group-hover:translate-x-1"
              >
                ↗
              </span>
            </Link>

            <Link
              href="/projects"
              className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-4 border border-white/60 bg-[#101f2b]/70 px-5 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:border-[#dfba77] hover:bg-[#dfba77] hover:text-[#101f2b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#101f2b] sm:px-6 sm:text-[11px]"
            >
              Explore Projects
              <span
                aria-hidden="true"
                className="text-base transition-transform duration-300 group-hover:translate-x-1"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* Right: Architectural service panel */}
        <aside className="hidden lg:block">
          <div className="border-l border-[#dfba77]/60 bg-[#101f2b]/75 px-7 py-8">
            <div className="mb-7">
              <span className="text-[9px] font-bold uppercase tracking-[0.23em] text-[#dfba77]">
                What we do
              </span>
              <h2 className="mt-3 font-serif text-[27px] leading-tight text-white">
                Spaces built
                <span className="block italic text-[#dfba77]">
                  for the future.
                </span>
              </h2>
            </div>

            <div className="border-t border-white/15">
              {services.map((service, index) => (
                <div
                  key={service}
                  className="flex items-center gap-4 border-b border-white/15 py-4"
                >
                  <span className="font-serif text-[11px] text-[#dfba77]">
                    0{index + 1}
                  </span>
                  <span className="text-[10px] font-medium uppercase leading-relaxed tracking-[0.1em] text-white/85">
                    {service}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/services"
              className="group mt-6 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#dfba77] transition-colors hover:text-white"
            >
              Discover our services
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </aside>

        {/* Bottom-right brand detail */}
        <div className="absolute bottom-5 right-8 hidden items-center gap-3 xl:flex">
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/70">
            Building excellence across Kenya
          </span>
          <span className="h-px w-8 bg-[#bd9143]" />
        </div>
      </div>

      {/* Bottom architectural accent */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[3px] w-24 bg-[#bd9143]"
      />
    </section>
  );
}
