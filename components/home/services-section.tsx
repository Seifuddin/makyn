
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  X,
  Sparkles,
  Building2,
  Hammer,
  HardHat,
  Paintbrush,
  House,
  Wrench,
} from "lucide-react";
import ArrowIcon from "@/components/ui/arrow-icon";
import { services } from "@/components/data/home-data";

const serviceImages: Record<string, string> = {
  "Building Construction": "/images/constrrr.jpeg",
  "Renovations & Remodelling":
    "/images/Makyncom/IMG-20261210-WA0003.jpg",
  "Masonry & Carpentry": "/images/mawe.jpeg",
  "Roofing & Ceilings":
    "/images/Makyncom/IMG-20261210-WA0015.jpg",
  "Painting & Finishing":
    "/images/Makyncom/IMG-20261210-WA0036.jpg",
  "Construction Solutions":
    "/images/Makyncom/IMG-20261210-WA0001.jpg",
};

const serviceDetails: Record<string, string[]> = {
  "Building Construction": [
    "Residential construction",
    "Commercial building projects",
    "Structural works and foundations",
    "Project supervision",
    "Building extensions",
  ],
  "Renovations & Remodelling": [
    "Residential renovations",
    "Commercial property upgrades",
    "Interior remodelling",
    "Structural alterations",
    "Property improvements",
  ],
  "Masonry & Carpentry": [
    "Brickwork and blockwork",
    "Concrete and masonry works",
    "Custom carpentry",
    "Doors and fittings",
    "General woodwork",
  ],
  "Roofing & Ceilings": [
    "Roof installation",
    "Roof repairs and maintenance",
    "Ceiling installation",
    "Roof structures",
    "Ceiling finishing",
  ],
  "Painting & Finishing": [
    "Interior painting",
    "Exterior painting",
    "Surface preparation",
    "Decorative finishes",
    "Final construction finishing",
  ],
  "Construction Solutions": [
    "Construction consultation",
    "Project planning",
    "Site supervision",
    "Building maintenance",
    "General construction works",
  ],
};

const serviceCategories: Record<string, string> = {
  "Building Construction": "Construction",
  "Renovations & Remodelling": "Renovation",
  "Masonry & Carpentry": "Craftsmanship",
  "Roofing & Ceilings": "Roofing",
  "Painting & Finishing": "Finishing",
  "Construction Solutions": "Solutions",
};

const serviceIcons: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  "Building Construction": Building2,
  "Renovations & Remodelling": House,
  "Masonry & Carpentry": Hammer,
  "Roofing & Ceilings": HardHat,
  "Painting & Finishing": Paintbrush,
  "Construction Solutions": Wrench,
};

type Service = (typeof services)[number];

function ServiceCard({
  service,
  onViewDetails,
}: {
  service: Service;
  onViewDetails: (service: Service) => void;
}) {
  const image = serviceImages[service.title];
  const details = serviceDetails[service.title] ?? [];
  const Icon = serviceIcons[service.title] ?? Building2;

  return (
    <article className="group relative h-full">
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

        {/* Service image */}
        <div className="relative h-52 w-full overflow-hidden bg-[#172b3a]">
          {image ? (
            <Image
              src={image}
              alt={`${service.title} by Makyn Construction`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-white/60">
              Image unavailable
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#101f2b]/95 via-[#172b3a]/30 to-transparent" />

          {/* Category badge */}
          <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur-sm">
            <Sparkles size={11} className="text-[#c99a45]" />
            <span className="text-[9px] font-semibold uppercase tracking-wider text-[#172b3a]">
              {serviceCategories[service.title] ?? "Our Services"}
            </span>
          </div>

          {/* Icon, title and description */}
          <div className="absolute bottom-3 left-3 right-3">
            <div className="relative flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/40 bg-white/95 shadow-sm backdrop-blur-sm">
                <Icon className="h-5 w-5 text-[#c99a45]" />
              </div>

              <h3 className="mb-1 text-base font-bold leading-tight text-white sm:text-lg">
                {service.title}
              </h3>
            </div>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/90">
              {service.description}
            </p>
          </div>
        </div>

        {/* Card content */}
        <div className="relative flex flex-1 flex-col p-4">
          {/* Decorative corner */}
          <div className="absolute right-0 top-0 h-12 w-12 overflow-hidden">
            <div className="absolute -right-6 -top-6 h-12 w-12 rotate-45 bg-[#c99a45]/10" />
          </div>

          {/* Service highlights */}
          <div className="mb-5 flex-1 space-y-1.5">
            {details.slice(0, 3).map((detail) => (
              <div
                key={detail}
                className="flex items-center gap-2.5"
              >
                <CheckCircle2
                  size={15}
                  strokeWidth={1.8}
                  className="shrink-0 text-[#c99a45]"
                />
                <span className="text-xs leading-5 text-[#172b3a]/75">
                  {detail}
                </span>
              </div>
            ))}

            {details.length > 3 && (
              <p className="pl-6 pt-1 text-[11px] font-medium text-[#a47d37]">
                +{details.length - 3} more services
              </p>
            )}
          </div>

          {/* Card actions */}
          <div className="flex items-center gap-2 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() => onViewDetails(service)}
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-md bg-[#172b3a] px-3 py-2.5 text-[10px] font-semibold text-white transition-all duration-300 hover:bg-[#a47d37]"
            >
              View Details
              <ExternalLink size={13} />
            </button>

            <Link
              href="/contact"
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-md border border-[#c99a45]/60 bg-white px-3 py-2.5 text-[10px] font-semibold text-[#172b3a] transition-all duration-300 hover:border-[#c99a45] hover:bg-[#c99a45] hover:text-white"
            >
              Enquire
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function ServiceModal({
  service,
  onClose,
}: {
  service: Service;
  onClose: () => void;
}) {
  const image = serviceImages[service.title];
  const details = serviceDetails[service.title] ?? [];
  const Icon = serviceIcons[service.title] ?? Building2;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 px-4 py-5 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal image */}
        <div className="relative h-48 w-full overflow-hidden bg-[#172b3a]">
          {image && (
            <Image
              src={image}
              alt={`${service.title} by Makyn Construction`}
              fill
              sizes="(max-width: 640px) 100vw, 512px"
              className="object-cover"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#101f2b]/95 via-[#172b3a]/20 to-transparent" />

          {/* Icon and title */}
          <div className="absolute bottom-4 left-4 right-14 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white shadow-md">
              <Icon className="h-5 w-5 text-[#c99a45]" />
            </div>

            <h3
              id="service-modal-title"
              className="text-xl font-bold leading-tight text-white"
            >
              {service.title}
            </h3>
          </div>

          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#101f2b]/70 text-white transition-colors hover:bg-[#c99a45]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal content */}
        <div className="p-5 sm:p-6">
          <p className="text-sm leading-7 text-[#172b3a]/70">
            {service.description}
          </p>

          {/* Detailed service list */}
          <div className="mt-6">
            <h4 className="mb-4 text-sm font-bold text-[#172b3a]">
              What We Offer
            </h4>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {details.map((detail) => (
                <div
                  key={detail}
                  className="flex items-center gap-2.5 rounded-lg bg-[#f7f6f2] p-3"
                >
                  <CheckCircle2
                    size={15}
                    strokeWidth={1.8}
                    className="shrink-0 text-[#c99a45]"
                  />
                  <span className="text-xs leading-5 text-[#172b3a]/80">
                    {detail}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Modal actions */}
          <div className="mt-6 space-y-3">
            <Link
              href="/contact"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#172b3a] px-4 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#a47d37]"
            >
              Enquire About This Service
              <ArrowRight size={15} />
            </Link>

            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-xs font-semibold text-[#172b3a] transition-colors hover:border-[#c99a45] hover:bg-[#f7f6f2]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<Service | null>(
    null
  );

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
      className="relative overflow-hidden bg-gradient-to-b from-white to-[#f7f6f2] px-5 py-16 text-[#172b3a] sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c99a45]/30 bg-white px-4 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#c99a45]" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#a47d37]">
              What We Do
            </span>
          </div>

          <h2
            id="services-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-[#172b3a] sm:text-4xl"
          >
            Building Excellence,
            <span className="text-[#a47d37]"> Delivering Quality.</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#c99a45]" />

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#172b3a]/65">
            At Makyn Construction Company Limited, we provide dependable
            construction services backed by skilled workmanship, careful
            planning and a commitment to quality at every stage.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.number}
              service={service}
              onViewDetails={setSelectedService}
            />
          ))}
        </div>

        {/* Section footer */}
        <div className="hidden mt-12 flex flex-col items-center justify-between gap-5 border-t border-[#172b3a]/10 pt-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#c99a45]" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#172b3a]/55">
              MAKYN CONSTRUCTION COMPANY LIMITED
            </span>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-md bg-[#172b3a] px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#a47d37]"
          >
            Explore All Services
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <ArrowIcon />
            </span>
          </Link>
        </div>
      </div>

      {/* Service details modal */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </section>
  );
}
