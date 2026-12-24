
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import BuildingCategoryCard from "./BuildingCategoryCard";
import { buildingCategories } from "./buildingCategoriesData";

export default function BuildingCategories() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const mobile = window.matchMedia("(min-width: 640px)");
    const desktop = window.matchMedia("(min-width: 1024px)");

    const updateVisibleCount = () => {
      const count = desktop.matches ? 3 : mobile.matches ? 2 : 1;

      setVisibleCount(count);
      setActiveIndex(0);

      if (sliderRef.current) {
        sliderRef.current.scrollTo({ left: 0, behavior: "instant" });
      }
    };

    updateVisibleCount();

    mobile.addEventListener("change", updateVisibleCount);
    desktop.addEventListener("change", updateVisibleCount);

    return () => {
      mobile.removeEventListener("change", updateVisibleCount);
      desktop.removeEventListener("change", updateVisibleCount);
    };
  }, []);

  const maxIndex = Math.max(
    0,
    buildingCategories.length - visibleCount
  );

  const scrollTo = (index: number) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const nextIndex = Math.max(0, Math.min(index, maxIndex));
    const card = slider.children[nextIndex] as HTMLElement | undefined;

    if (!card) return;

    slider.scrollTo({
      left: card.offsetLeft - slider.offsetLeft,
      behavior: "smooth",
    });

    setActiveIndex(nextIndex);
  };

  const updateActiveIndex = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const cards = Array.from(slider.children) as HTMLElement[];

    let closest = 0;
    let distance = Infinity;

    cards.forEach((card, index) => {
      const currentDistance = Math.abs(
        card.offsetLeft - slider.offsetLeft - slider.scrollLeft
      );

      if (currentDistance < distance) {
        distance = currentDistance;
        closest = index;
      }
    });

    setActiveIndex(Math.min(closest, maxIndex));
  };

  const previous = () => {
    scrollTo(
      activeIndex <= 0
        ? maxIndex
        : Math.max(0, activeIndex - visibleCount)
    );
  };

  const next = () => {
    scrollTo(
      activeIndex >= maxIndex
        ? 0
        : Math.min(maxIndex, activeIndex + visibleCount)
    );
  };

  const pageStarts = Array.from(
    {
      length: Math.ceil(buildingCategories.length / visibleCount),
    },
    (_, index) => Math.min(index * visibleCount, maxIndex)
  ).filter(
    (value, index, array) => array.indexOf(value) === index
  );

  const currentPage = Math.max(
    0,
    pageStarts.findIndex(
      (start, index) =>
        activeIndex >= start &&
        (index === pageStarts.length - 1 ||
          activeIndex < pageStarts[index + 1])
    )
  );

  return (
    <section
      id="building-categories"
      aria-labelledby="building-categories-heading"
      className="relative overflow-hidden bg-[#f7f6f2] px-5 py-12 text-[#172b3a] sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION INTRODUCTION */}
        <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">

          <div className="max-w-2xl">

            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#c99a45]" />

              <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#a47d37]">
                Our Construction Expertise
              </span>
            </div>

            <h2
              id="building-categories-heading"
              className="text-3xl font-semibold leading-[1.1] tracking-[-0.045em] sm:text-4xl lg:text-[2.8rem]"
            >
              Creating Spaces.
              <span className="block text-[#a47d37]">
                Building Possibilities.
              </span>
            </h2>

          </div>

          <div className="max-w-md lg:pb-1">

            <p className="text-[12px] leading-[1.8] text-[#172b3a]/65 sm:text-[13px]">
              From places we call home to spaces where businesses grow
              and communities thrive, we approach every project with
              a commitment to quality, functionality and lasting value.
            </p>

            <div className="mt-3 flex items-center gap-3">
              <span className="h-px w-7 bg-[#c99a45]" />

              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#172b3a]/70">
                Built With Purpose
              </span>
            </div>

          </div>
        </div>

        {/* CATEGORY HEADER */}
        <div className="mb-4 flex items-center justify-between border-b border-[#172b3a]/15 pb-3">

          <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#172b3a]/55">
            Building Categories
          </span>

          <span className="text-[10px] font-semibold tabular-nums text-[#a47d37]">
            {String(buildingCategories.length).padStart(2, "0")} Project Types
          </span>

        </div>

        {/* CATEGORY CAROUSEL */}
        <div
          ref={sliderRef}
          onScroll={updateActiveIndex}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {buildingCategories.map((category, index) => (
            <div
              key={category.slug}
              className="w-[88%] shrink-0 snap-start sm:w-[calc((100%-12px)/2)] lg:w-[calc((100%-24px)/3)]"
            >
              <BuildingCategoryCard
                slug={category.slug}
                number={category.number}
                title={category.title}
                description={category.description}
                image={category.image}
                examples={category.examples}
                size={index < 2 ? "large" : "normal"}
              />
            </div>
          ))}
        </div>

        {/* CAROUSEL NAVIGATION */}
        {buildingCategories.length > visibleCount && (
          <div className="mt-5 flex items-center justify-between gap-3">

            <div className="flex items-center gap-2">
              {pageStarts.map((pageStart, index) => (
                <button
                  key={pageStart}
                  type="button"
                  onClick={() => scrollTo(pageStart)}
                  aria-label={`Go to category group ${index + 1}`}
                  aria-current={
                    currentPage === index ? "true" : undefined
                  }
                  className={`h-[3px] transition-all duration-300 ${
                    currentPage === index
                      ? "w-9 bg-[#c99a45]"
                      : "w-4 bg-[#172b3a]/20 hover:bg-[#c99a45]/60"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">

              <span className="mr-2 text-[10px] tabular-nums text-[#172b3a]/45">
                {String(
                  Math.min(activeIndex + 1, buildingCategories.length)
                ).padStart(2, "0")}
                {" / "}
                {String(buildingCategories.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={previous}
                aria-label="Previous categories"
                className="flex h-9 w-9 items-center justify-center border border-[#172b3a]/15 text-[#172b3a] transition-colors duration-300 hover:border-[#172b3a] hover:bg-[#172b3a] hover:text-white"
              >
                <ArrowLeft size={15} />
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Next categories"
                className="flex h-9 w-9 items-center justify-center border border-[#172b3a] bg-[#172b3a] text-white transition-colors duration-300 hover:border-[#c99a45] hover:bg-[#c99a45] hover:text-[#172b3a]"
              >
                <ArrowRight size={15} />
              </button>

            </div>
          </div>
        )}

        {/* PROJECT CTA */}
        <div className="hidden relative rounded mt-7 overflow-hidden bg-[#172b3a] px-5 py-6 sm:px-7 lg:px-9">

          {/* Architectural accent */}
          <div className="pointer-events-none absolute -right-12 -top-20 h-52 w-52 rounded-full border border-[#dfba77]/15" />

          <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

            <div className="max-w-xl">

              <span className="mb-2 block text-[9px] font-bold uppercase tracking-[0.2em] text-[#dfba77]">
                Your Next Project Starts Here
              </span>

              <h3 className="text-xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-2xl">
                Have a building project in mind?
              </h3>

              <p className="mt-2 text-[12px] leading-6 text-white/65">
                Let's discuss your vision and bring your construction
                project to life.
              </p>

            </div>

            <Link
              href="/contact"
              className="group inline-flex w-fit shrink-0 items-center justify-center gap-4 border border-[#c99a45] px-5 py-3 text-[9px] font-bold uppercase tracking-[0.13em] text[#172b3a] rounded-full transition-all duration-300 hover: bg-[#c99a45] text-[#172b3a]"
            >
              Discuss Your Project

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
}
