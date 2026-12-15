
"use client";

import { useEffect, useRef, useState } from "react";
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
      setVisibleCount(desktop.matches ? 3 : mobile.matches ? 2 : 1);
    };

    updateVisibleCount();

    mobile.addEventListener("change", updateVisibleCount);
    desktop.addEventListener("change", updateVisibleCount);

    return () => {
      mobile.removeEventListener("change", updateVisibleCount);
      desktop.removeEventListener("change", updateVisibleCount);
    };
  }, []);

  const maxIndex = Math.max(0, buildingCategories.length - visibleCount);

  const scrollTo = (index: number) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const nextIndex = Math.max(0, Math.min(index, maxIndex));
    const card = slider.children[nextIndex] as HTMLElement | undefined;

    if (!card) return;

    const sliderRect = slider.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    slider.scrollTo({
      left: slider.scrollLeft + cardRect.left - sliderRect.left,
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
      const cardLeft =
        card.getBoundingClientRect().left -
        slider.getBoundingClientRect().left +
        slider.scrollLeft;

      const currentDistance = Math.abs(cardLeft - slider.scrollLeft);

      if (currentDistance < distance) {
        distance = currentDistance;
        closest = index;
      }
    });

    setActiveIndex(Math.min(closest, maxIndex));
  };

  const previous = () => {
    scrollTo(activeIndex <= 0 ? maxIndex : activeIndex - visibleCount);
  };

  const next = () => {
    scrollTo(activeIndex >= maxIndex ? 0 : activeIndex + visibleCount);
  };

  const pageStarts = Array.from(
    { length: Math.ceil(buildingCategories.length / visibleCount) },
    (_, index) => Math.min(index * visibleCount, maxIndex)
  ).filter((value, index, array) => array.indexOf(value) === index);

  const currentPage = Math.max(
    0,
    pageStarts.findIndex(
      (start, index) =>
        activeIndex >= start &&
        (index === pageStarts.length - 1 || activeIndex < pageStarts[index + 1])
    )
  );

  return (
    <section className="relative overflow-hidden bg-[#f7f5f0] px-4 py-9 sm:px-5 sm:py-11 lg:py-12">
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[#bd9143]/[0.035] blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Introduction */}
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#bd9143]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#bd9143]">
                OUR CONSTRUCTION EXPERTISE
              </span>
            </div>

            <h2 className="font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.04em] sm:text-4xl lg:text-[2.8rem]">
              Creating Spaces.
              <br />
              <span className="font-normal italic text-[#bd9143]">
                Building Possibilities.
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:pb-1">
            <p className="text-[13px] leading-7 text-[#172b3a]/70 sm:text-sm">
              From places we call home to spaces where businesses grow
              and communities thrive, we approach every project with
              a commitment to quality, functionality and lasting value.
            </p>

            <div className="mt-3 flex items-center gap-3">
              <span className="h-px w-7 bg-[#bd9143]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#172b3a]">
                BUILT WITH PURPOSE
              </span>
            </div>
          </div>
        </div>

        {/* Category label */}
        <div className="mb-3 flex items-center justify-between border-b border-[#172b3a]/15 pb-2.5">
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#172b3a]/60">
            BUILDING CATEGORIES
          </span>

          <span className="text-[10px] font-medium text-[#bd9143]">
            {String(buildingCategories.length).padStart(2, "0")} PROJECT TYPES
          </span>
        </div>

        {/* Carousel */}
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

        {/* Navigation */}
        {buildingCategories.length > visibleCount && (
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {pageStarts.map((pageStart, index) => (
                <button
                  key={pageStart}
                  type="button"
                  onClick={() => scrollTo(pageStart)}
                  aria-label={`Go to category group ${index + 1}`}
                  aria-current={currentPage === index ? "true" : undefined}
                  className={`h-[3px] transition-all duration-300 ${
                    currentPage === index
                      ? "w-8 bg-[#bd9143]"
                      : "w-4 bg-[#172b3a]/20 hover:bg-[#bd9143]/60"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="mr-1 text-[10px] tabular-nums text-[#172b3a]/45">
                {String(Math.min(activeIndex + 1, buildingCategories.length)).padStart(2, "0")}
                {" / "}
                {String(buildingCategories.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={previous}
                aria-label="Previous categories"
                className="flex h-9 w-9 items-center justify-center border border-[#172b3a]/15 text-[#172b3a] transition-colors hover:bg-[#172b3a] hover:text-white"
              >
                ←
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Next categories"
                className="flex h-9 w-9 items-center justify-center border border-[#172b3a] bg-[#172b3a] text-white transition-colors hover:border-[#bd9143] hover:bg-[#bd9143] hover:text-[#172b3a]"
              >
                →
              </button>
            </div>
          </div>
        )}

        {/* Compact CTA */}
        <div className="relative mt-6 hidden overflow-hidden bg-[#172b3a] px-6 py-6 sm:px-8 lg:px-10">
          <div className="absolute -right-12 -top-20 h-52 w-52 rounded-full border border-[#d5b16b]/15" />

          <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.23em] text-[#d5b16b]">
                YOUR NEXT PROJECT STARTS HERE
              </span>

              <h3 className="text-2xl font-medium leading-tight text-white sm:text-3xl">
                Have a building project in mind?
              </h3>

              <p className="mt-2 text-xs leading-6 text-white/65">
                Let's discuss your vision and bring your construction
                project to life.
              </p>
            </div>

            <a
              href="/contact"
              className="group inline-flex w-fit shrink-0 items-center gap-4 border border-[#bd9143] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-[#bd9143]"
            >
              Discuss Your Project
              <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
