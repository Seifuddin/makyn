import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  HardHat,
  ShieldCheck,
  Ruler,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Construction",
    description: "Built to last",
  },
  {
    icon: ShieldCheck,
    title: "Quality",
    description: "Without compromise",
  },
  {
    icon: Ruler,
    title: "Finishing",
    description: "Every detail matters",
  },
];

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-[#101f2b] text-[#f7f5f0] md:min-h-[660px] lg:min-h-[690px]"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/herro.jpeg"
          alt="Makyn Construction building project"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Image overlays */}
      <div className="absolute inset-0 -z-10 bg-[#101f2b]/70" />
      <div className="absolute inset-0 -z-10 bg-black/20" />

      {/* Main content */}
      <div className="relative mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 md:py-24 lg:px-12">

        <div className="max-w-3xl">

          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-2.5">
            <span className="h-px w-8 bg-[#bd9143]" />

            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#dfba77] sm:text-sm">
              Makyn Construction Company
            </span>
          </div>

          {/* Heading */}
          <h1
            id="hero-heading"
            className="text-4xl font-bold leading-[1.08] tracking-tight text-[#f7f5f0] sm:text-5xl md:text-6xl lg:text-[68px]"
          >
            Building with
            <span className="block font-normal italic text-[#dfba77]">
              purpose.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Makyn Construction Company Limited delivers professional building
            construction, residential and commercial projects, renovations and
            finishing services across Kenya — with a commitment to quality
            workmanship and lasting value.
          </p>

          {/* Action buttons */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">

            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 rounded-md bg-[#bd9143] px-7 py-3.5 text-sm font-bold text-[#101f2b] transition-colors duration-300 hover:bg-[#dfba77]"
            >
              Start a Project

              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-3 rounded-md border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/15"
            >
              Explore Projects

              <ArrowRight className="h-4 w-4" />
            </Link>

          </div>

          {/* Services / impact statement */}
          <div className="mt-12 max-w-2xl border-t border-white/20 pt-6">

            <div className="grid grid-cols-3 gap-4">

              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="flex items-start gap-2.5"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#dfba77]" />

                    <div>
                      <p className="text-xs font-semibold text-white sm:text-sm">
                        {service.title}
                      </p>

                      <p className="mt-1 text-[10px] text-white/55 sm:text-xs">
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-[#bd9143]" />

    </section>
  );
}