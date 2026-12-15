
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const testimonials = [
  {
    quote:
      "The team demonstrated professionalism, clear communication and great attention to detail throughout the project.",
    name: "Residential Client",
    project: "Residential Construction",
    number: "01",
  },
  {
    quote:
      "From planning to finishing, the process was handled with care. We appreciated the commitment to quality workmanship.",
    name: "Property Owner",
    project: "Renovation & Remodelling",
    number: "02",
  },
  {
    quote:
      "The finishing work made a real difference to the space. The team focused on the details and delivered a neat result.",
    name: "Business Client",
    project: "Painting & Finishing",
    number: "03",
  },
  {
    quote:
      "The construction process was well coordinated, and the team maintained a strong focus on quality and professionalism.",
    name: "Project Client",
    project: "Building Construction",
    number: "04",
  },
  {
    quote:
      "We appreciated the attention given to the finer details. The workmanship and overall approach made a positive impression.",
    name: "Property Developer",
    project: "Interior Finishing",
    number: "05",
  },
  {
    quote:
      "The team approached the project with commitment and care, making the entire experience straightforward and reassuring.",
    name: "Commercial Client",
    project: "Commercial Projects",
    number: "06",
  },
];

export default function TestimonialsSection() {
  const [visibleCount, setVisibleCount] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const tablet = window.matchMedia("(min-width: 640px)");
    const desktop = window.matchMedia("(min-width: 1024px)");

    const updateVisibleCount = () => {
      const count = desktop.matches ? 3 : tablet.matches ? 2 : 1;
      setVisibleCount(count);
      setActiveIndex(0);
    };

    updateVisibleCount();

    tablet.addEventListener("change", updateVisibleCount);
    desktop.addEventListener("change", updateVisibleCount);

    return () => {
      tablet.removeEventListener("change", updateVisibleCount);
      desktop.removeEventListener("change", updateVisibleCount);
    };
  }, []);

  const pageStarts = Array.from(
    {
      length: Math.ceil(
        (testimonials.length - visibleCount) / visibleCount
      ) + 1,
    },
    (_, index) =>
      Math.min(
        index * visibleCount,
        testimonials.length - visibleCount
      )
  ).filter((value, index, array) => array.indexOf(value) === index);

  const currentPage = Math.max(
    0,
    pageStarts.indexOf(activeIndex)
  );

  const previous = () => {
    setActiveIndex(
      pageStarts[
        currentPage === 0 ? pageStarts.length - 1 : currentPage - 1
      ]
    );
  };

  const next = () => {
    setActiveIndex(
      pageStarts[
        currentPage === pageStarts.length - 1 ? 0 : currentPage + 1
      ]
    );
  };

  const cardWidth = `calc((100% - ${12 * (visibleCount - 1)}px) / ${visibleCount})`;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="overflow-hidden bg-[#f7f5f0] px-5 py-8 text-[#172b3a] sm:px-8 sm:py-10 lg:px-12 lg:py-11"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="h-px w-8 bg-[#bd9143]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.23em] text-[#98702f]">
                Voices of our clients
              </span>
            </div>

            <h2
              id="testimonials-heading"
              className="font-serif text-[32px] leading-[1.08] tracking-[-0.04em] sm:text-[40px] lg:text-[46px]"
            >
              The experience
              <span className="ml-2 font-normal italic text-[#b28743]">
                behind the work.
              </span>
            </h2>
          </div>

          <p className="max-w-[330px] text-[12px] leading-[1.7] text-[#172b3a]/60">
            Every project is a collaboration. Discover the experiences
            and relationships that shape the work we do.
          </p>
        </div>

        {/* Responsive testimonial slider */}
        <div className="overflow-hidden">
          <div
            className="flex items-stretch gap-3 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(calc(-${activeIndex} * ((100% + 12px) / ${visibleCount})))`,
            }}
          >
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.number}
                style={{ flex: `0 0 ${cardWidth}` }}
                className="flex min-w-0 flex-col border border-[#172b3a]/10 bg-white p-4 shadow-[0_8px_28px_rgba(23,43,58,0.035)] sm:p-4"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#98702f]">
                    {testimonial.project}
                  </span>

                  <span className="shrink-0 font-serif text-xs tabular-nums text-[#172b3a]/35">
                    {testimonial.number}
                  </span>
                </div>

                <div className="mb-2 font-serif text-[36px] leading-[0.7] text-[#bd9143]/65">
                  “
                </div>

                <blockquote className="flex-1 font-serif text-[15px] leading-[1.55] tracking-[-0.015em] text-[#172b3a]">
                  {testimonial.quote}
                </blockquote>

                <div className="mt-4 flex items-center gap-3 border-t border-[#172b3a]/10 pt-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#bd9143]/40 bg-[#f7f5f0] font-serif text-sm italic text-[#98702f]">
                    {testimonial.name.charAt(0)}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-[#172b3a]">
                      {testimonial.name}
                    </p>
                    <p className="mt-0.5 text-[8px] uppercase tracking-[0.12em] text-[#172b3a]/45">
                      Project client
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Slider navigation */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {pageStarts.map((pageStart, index) => (
              <button
                key={pageStart}
                type="button"
                onClick={() => setActiveIndex(pageStart)}
                aria-label={`Go to testimonial group ${index + 1}`}
                aria-current={activeIndex === pageStart ? "true" : undefined}
                className={`h-[3px] transition-all duration-300 ${
                  activeIndex === pageStart
                    ? "w-9 bg-[#bd9143]"
                    : "w-4 bg-[#172b3a]/20 hover:bg-[#bd9143]/60"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-1 text-[10px] tabular-nums text-[#172b3a]/45">
              {String(activeIndex + 1).padStart(2, "0")} –{" "}
              {String(
                Math.min(activeIndex + visibleCount, testimonials.length)
              ).padStart(2, "0")}{" "}
              / 06
            </span>

            <button
              type="button"
              onClick={previous}
              aria-label="Previous testimonials"
              className="flex h-9 w-9 items-center justify-center border border-[#172b3a]/15 text-[#172b3a] transition-colors hover:border-[#172b3a] hover:bg-[#172b3a] hover:text-white"
            >
              ←
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonials"
              className="flex h-9 w-9 items-center justify-center border border-[#172b3a] bg-[#172b3a] text-white transition-colors hover:border-[#bd9143] hover:bg-[#bd9143] hover:text-[#172b3a]"
            >
              →
            </button>
          </div>
        </div>

        {/* Closing detail */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#172b3a]/10 pt-4">
          <p className="font-serif text-sm italic text-[#172b3a]/65">
            Good work leaves a lasting impression.
          </p>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[#98702f] transition-colors hover:text-[#172b3a]"
          >
            Start a conversation
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
