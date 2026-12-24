
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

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
      length:
        Math.ceil((testimonials.length - visibleCount) / visibleCount) + 1,
    },
    (_, index) =>
      Math.min(
        index * visibleCount,
        testimonials.length - visibleCount
      )
  ).filter((value, index, array) => array.indexOf(value) === index);

  const currentPage = Math.max(0, pageStarts.indexOf(activeIndex));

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
      className="overflow-hidden bg-[#f7f6f2] px-5 py-12 text-[#172b3a] sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#c99a45]" />

              <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#a47d37]">
                Client Experiences
              </span>
            </div>

            <h2
              id="testimonials-heading"
              className="max-w-2xl text-[30px] font-semibold leading-[1.12] tracking-[-0.045em] sm:text-[38px] lg:text-[44px]"
            >
              The people behind
              <span className="text-[#a47d37]"> every project.</span>
            </h2>
          </div>

          <p className="max-w-[330px] text-[12px] leading-[1.8] text-[#172b3a]/60">
            Every project is built on collaboration, trust and attention
            to detail. Here's what our clients have to say about their
            experience.
          </p>

        </div>

        {/* TESTIMONIAL SLIDER */}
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
                className="flex min-w-0 flex-col border border-[#172b3a]/10 bg-white p-4 transition-colors duration-300 hover:border-[#c99a45]/60 sm:p-5"
              >

                {/* CARD TOP */}
                <div className="mb-5 flex items-center justify-between gap-2">

                  <span className="text-[9px] font-bold uppercase tracking-[0.13em] text-[#a47d37]">
                    {testimonial.project}
                  </span>

                  <span className="text-[10px] font-semibold tabular-nums text-[#172b3a]/30">
                    {testimonial.number}
                  </span>

                </div>

                {/* QUOTE */}
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-px w-6 bg-[#c99a45]" />
                  <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#172b3a]/35">
                    Client Feedback
                  </span>
                </div>

                <blockquote className="flex-1 text-[13px] font-medium leading-[1.8] tracking-[-0.01em] text-[#172b3a] sm:text-[14px]">
                  "{testimonial.quote}"
                </blockquote>

                {/* CLIENT DETAILS */}
                <div className="mt-5 flex items-center gap-3 border-t border-[#172b3a]/10 pt-4">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#172b3a] text-sm font-semibold text-[#dfba77]">
                    {testimonial.name.charAt(0)}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-[#172b3a]">
                      {testimonial.name}
                    </p>

                    <p className="mt-0.5 text-[9px] uppercase tracking-[0.1em] text-[#172b3a]/45">
                      Makyn Client
                    </p>
                  </div>

                </div>

              </article>
            ))}
          </div>

        </div>

        {/* SLIDER NAVIGATION */}
        <div className="mt-5 flex items-center justify-between gap-3">

          <div className="flex items-center gap-2">
            {pageStarts.map((pageStart, index) => (
              <button
                key={pageStart}
                type="button"
                onClick={() => setActiveIndex(pageStart)}
                aria-label={`Go to testimonial group ${index + 1}`}
                aria-current={
                  activeIndex === pageStart ? "true" : undefined
                }
                className={`h-[3px] transition-all duration-300 ${
                  activeIndex === pageStart
                    ? "w-9 bg-[#c99a45]"
                    : "w-4 bg-[#172b3a]/20 hover:bg-[#c99a45]/60"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">

            <span className="mr-2 text-[10px] tabular-nums text-[#172b3a]/45">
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
              className="flex h-9 w-9 items-center justify-center border border-[#172b3a]/15 text-[#172b3a] transition-colors duration-300 hover:border-[#172b3a] hover:bg-[#172b3a] hover:text-white"
            >
              <ArrowLeft size={15} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonials"
              className="flex h-9 w-9 items-center justify-center border border-[#172b3a] bg-[#172b3a] text-white transition-colors duration-300 hover:border-[#c99a45] hover:bg-[#c99a45] hover:text-[#172b3a]"
            >
              <ArrowRight size={15} />
            </button>

          </div>
        </div>

        {/* CLOSING DETAIL */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#172b3a]/10 pt-4">

          <p className="text-[12px] font-medium text-[#172b3a]/60">
            Quality workmanship. Relationships built on trust.
          </p>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[#a47d37] transition-colors duration-300 hover:text-[#172b3a]"
          >
            Start a conversation

            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>

      </div>
    </section>
  );
}
