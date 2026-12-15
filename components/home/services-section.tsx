
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import ArrowIcon from "@/components/ui/arrow-icon";
import { services } from "@/components/data/home-data";

const serviceImages: Record<string, string> = {
  "Building Construction": "/images/constrrr.jpeg",
  "Renovations & Remodelling": "/images/Makyncom/IMG-20261210-WA0003.jpg",
  "Masonry & Carpentry": "/images/mawe.jpeg",
  "Roofing & Ceilings": "/images/Makyncom/IMG-20261210-WA0015.jpg",
  "Painting & Finishing": "/images/Makyncom/IMG-20261210-WA0036.jpg",
  "Construction Solutions": "/images/Makyncom/IMG-20261210-WA0001.jpg",
};

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<
    (typeof services)[number] | null
  >(null);

  useEffect(() => {
    if (!selectedService) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedService(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedService]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#f7f6f2] px-5 py-11 text-[#172b3a] sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-7 flex flex-col justify-between gap-5 border-b border-[#172b3a]/15 pb-6 sm:mb-9 sm:flex-row sm:items-end lg:mb-10 lg:pb-7">

          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#a47d37]">
                02 / 06
              </span>
              <span className="h-px w-8 bg-[#c99a45]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#172b3a]/55">
                What we do
              </span>
            </div>

            <h2
              id="services-heading"
              className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.04em]"
            >
              Our areas of
              <span className="ml-2 font-normal italic text-[#a47d37]">
                expertise.
              </span>
            </h2>
          </div>

          <div className="max-w-sm sm:pb-1">
            <p className="text-[12px] leading-6 text-[#172b3a]/65 sm:text-[13px]">
              Practical solutions. Skilled workmanship. A commitment
              to getting the details right, from the first foundation
              to the final finish.
            </p>

            <div className="mt-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#bd9143]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#172b3a]/55">
                Quality in every detail
              </span>
            </div>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service, index) => {
            const image = serviceImages[service.title];

            return (
              <article
                key={service.number}
                className="group relative flex min-w-0 flex-col overflow-hidden border border-[#172b3a]/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-[#bd9143]/45 hover:shadow-[0_15px_35px_rgba(23,43,58,0.09)]"
              >
                {/* Service image */}
                <div className="group/image relative aspect-[16/9] w-full overflow-hidden bg-[#e8e3d9]">
                  {image ? (
                    <Image
                      src={image}
                      alt={`${service.title} by Makyn Construction`}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={`${service.title} image unavailable`}
                      className="flex h-full w-full items-center justify-center bg-[#172b3a] text-xs text-white/60"
                    >
                      Image unavailable
                    </div>
                  )}

                  {/* Refined image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101f2b]/70 via-[#172b3a]/5 to-transparent" />

                  {/* Service number */}
                  <div className="absolute bottom-4 left-5 flex items-center gap-3">
                    <span className="font-serif text-xl text-white/90">
                      {service.number}
                    </span>
                    <span className="h-px w-7 bg-[#dfba77]" />
                  </div>

                  {/* Quick view icon */}
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    aria-label={`Quick view ${service.title}`}
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-white/50 bg-[#172b3a]/55 text-white backdrop-blur-sm transition-all duration-300 hover:border-[#c99a45] hover:bg-[#c99a45]"
                  >
                    <ArrowIcon />
                  </button>

                  {/* Gold image accent */}
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#c99a45] transition-all duration-500 group-hover:w-full" />
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="h-px w-5 bg-[#c99a45]" />
                      <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#a47d37]">
                        Makyn expertise
                      </span>
                    </div>

                    <h3 className="font-serif text-[19px] font-semibold leading-tight tracking-[-0.025em] text-[#172b3a] sm:text-xl">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-[12px] leading-[1.75] text-[#172b3a]/65 sm:text-[13px]">
                      {service.description}
                    </p>
                  </div>

                  {/* Card actions */}
                  <div className="mt-5 flex items-center gap-3 border-t border-[#172b3a]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex min-h-9 flex-1 items-center justify-center bg-[#172b3a] px-3 py-2.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-300 hover:bg-[#a47d37] sm:text-[10px]"
                    >
                      Quick view
                    </button>

                    <Link
                      href="/services"
                      className="group/link inline-flex min-h-9 flex-1 items-center justify-center gap-2 border border-[#172b3a]/20 px-2 py-2.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#172b3a] transition-all duration-300 hover:border-[#c99a45] hover:bg-[#c99a45] hover:text-white sm:text-[10px]"
                    >
                      Explore services
                      <span className="transition-transform duration-300 group-hover/link:translate-x-1">
                        <ArrowIcon />
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Section footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#172b3a]/15 pt-4">
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-5 bg-[#c99a45]" />
            <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#172b3a]/45">
              MAKYN CONSTRUCTION COMPANY LIMITED
            </p>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#172b3a] transition-colors hover:text-[#a47d37]"
          >
            View all services
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <ArrowIcon />
            </span>
          </Link>
        </div>
      </div>

      {/* Service Quick View Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#101f2b]/85 px-4 py-5 backdrop-blur-sm"
          onClick={() => setSelectedService(null)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            className="relative my-auto w-full max-w-lg overflow-hidden border border-white/15 bg-[#f7f6f2] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal image */}
            <div className="group relative aspect-[16/8] w-full overflow-hidden bg-[#172b3a]/10">
              {serviceImages[selectedService.title] && (
                <Image
                  src={serviceImages[selectedService.title]}
                  alt={selectedService.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 512px"
                  className="object-cover"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#101f2b]/75 to-transparent" />

              <div className="absolute bottom-4 left-5 flex items-center gap-3">
                <span className="font-serif text-xl text-white">
                  {selectedService.number}
                </span>
                <span className="h-px w-7 bg-[#dfba77]" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/90">
                  Our services
                </span>
              </div>

              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-white/50 bg-[#101f2b]/65 text-xl text-white transition-colors hover:border-[#c99a45] hover:bg-[#c99a45]"
              >
                ×
              </button>
            </div>

            {/* Modal content */}
            <div className="p-5 sm:p-7">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-7 bg-[#c99a45]" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a47d37]">
                  Makyn Construction
                </span>
              </div>

              <h3
                id="service-modal-title"
                className="font-serif text-2xl font-semibold leading-tight tracking-[-0.03em] text-[#172b3a] sm:text-3xl"
              >
                {selectedService.title}
              </h3>

              <p className="mt-3 text-[13px] leading-7 text-[#172b3a]/70">
                {selectedService.description}
              </p>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <Link
                  href="/services"
                  onClick={() => setSelectedService(null)}
                  className="flex flex-1 items-center justify-center gap-2 bg-[#172b3a] px-4 py-3 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#a47d37]"
                >
                  Explore services
                  <ArrowIcon />
                </Link>

                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="flex flex-1 items-center justify-center border border-[#172b3a]/20 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#172b3a] transition-colors hover:border-[#c99a45] hover:text-[#a47d37]"
                >
                  Close details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
