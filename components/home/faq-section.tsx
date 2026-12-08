
"use client";

import { useState } from "react";
import ArrowIcon from "@/components/ui/arrow-icon";

const faqs = [
  {
    question: "What construction services does Makyn offer?",
    answer:
      "Makyn Construction Company Limited offers building construction, renovations and remodelling, masonry and carpentry, roofing and ceiling installation, painting and finishing, and plumbing and electrical works.",
  },
  {
    question: "Do you handle both new builds and renovations?",
    answer:
      "Yes. We cater to new construction projects as well as renovation, remodelling and finishing work. Contact us to discuss the scope and requirements of your project.",
  },
  {
    question: "How do I get a quotation for my project?",
    answer:
      "Get in touch with our team and share your project location, type of work, approximate size and requirements. We can discuss the details needed to prepare an appropriate quotation.",
  },
  {
    question: "How long does a construction project take?",
    answer:
      "The timeline depends on the project's size, complexity, materials and site conditions. Once we understand your requirements, we can discuss a realistic schedule for the work.",
  },
  {
    question: "Can I customise the design to suit my needs and budget?",
    answer:
      "We welcome discussions about your preferred design, priorities and budget. The scope, materials and proposed solutions can then be considered to help align the project with your requirements.",
  },
  {
    question: "How do I get started with Makyn?",
    answer:
      "Start by contacting us with a brief description of your project. We can discuss your goals, understand the work required and explain the next steps.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-[#f7f5f0] px-5 py-16 text-[#172b3a] sm:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-9 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          {/* Introduction */}
          <div className="relative lg:sticky lg:top-24 lg:self-start">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-px w-7 bg-[#bd9143]" />
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#8d692e]">
                FREQUENTLY ASKED QUESTIONS
              </p>
            </div>

            <h2
              id="faq-heading"
              className="max-w-md font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.04em] sm:text-4xl lg:text-[2.8rem]"
            >
              Good projects
              <span className="block font-normal italic text-[#a77c35]">
                start with clarity.
              </span>
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-[#172b3a]/65">
              Find answers to common questions about our construction
              services, project planning and getting started.
            </p>

            {/* Contact prompt */}
            <div className="mt-7 max-w-sm border-t border-[#172b3a]/15 pt-5">
              <p className="text-sm font-semibold">
                Have a project in mind?
              </p>

              <p className="mt-1 text-xs leading-5 text-[#172b3a]/60">
                Talk to us about what you want to build.
              </p>

              <a
                href="#contact"
                className="group mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#8d692e] transition-colors hover:text-[#172b3a]"
              >
                Talk to our team
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </a>
            </div>

            {/* Decorative architectural detail */}
            <div className="pointer-events-none absolute -right-2 top-1 hidden h-28 w-28 border-r border-t border-[#bd9143]/25 lg:block" />
          </div>

          {/* FAQ panel */}
          <div className="relative">
            <div className="mb-3 flex items-center justify-between border-b border-[#172b3a]/15 pb-3">
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#172b3a]/45">
                Questions & answers
              </span>
              <span className="text-[10px] tabular-nums text-[#172b3a]/45">
                01 — 06
              </span>
            </div>

            <div>
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const answerId = `faq-answer-${index}`;
                const questionId = `faq-question-${index}`;

                return (
                  <article
                    key={faq.question}
                    className={`relative border-b transition-colors duration-300 ${
                      isOpen
                        ? "border-[#bd9143]/55"
                        : "border-[#172b3a]/12"
                    }`}
                  >
                    <h3>
                      <button
                        id={questionId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() =>
                          setOpenIndex(isOpen ? null : index)
                        }
                        className="group flex w-full items-center gap-4 py-[17px] text-left sm:py-[19px]"
                      >
                        {/* Number */}
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center text-[10px] font-semibold tabular-nums transition-colors duration-300 ${
                            isOpen
                              ? "bg-[#172b3a] text-[#dfba77]"
                              : "bg-[#172b3a]/[0.045] text-[#a77c35] group-hover:bg-[#172b3a]/[0.09]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* Question */}
                        <span
                          className={`flex-1 font-serif text-sm font-semibold leading-5 transition-colors sm:text-[15px] ${
                            isOpen
                              ? "text-[#98702f]"
                              : "text-[#172b3a] group-hover:text-[#98702f]"
                          }`}
                        >
                          {faq.question}
                        </span>

                        {/* Expand indicator */}
                        <span
                          aria-hidden="true"
                          className={`relative flex h-7 w-7 shrink-0 items-center justify-center transition-all duration-300 ${
                            isOpen
                              ? "rotate-180 text-[#98702f]"
                              : "text-[#172b3a]/60 group-hover:text-[#98702f]"
                          }`}
                        >
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            className="h-4 w-4"
                          >
                            <path
                              d="M4.5 7.5 10 13l5.5-5.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="square"
                              strokeLinejoin="miter"
                            />
                          </svg>
                        </span>
                      </button>
                    </h3>

                    {/* Answer */}
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      hidden={!isOpen}
                      className="pb-5 pl-12 pr-8"
                    >
                      <div className="border-l-2 border-[#bd9143] pl-4">
                        <p className="max-w-xl text-sm leading-6 text-[#172b3a]/70 sm:text-[13px]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom count */}
            <div className="mt-4 flex items-center justify-between">
              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#172b3a]/40">
                Makyn Construction
              </span>

              <span className="text-[10px] tabular-nums text-[#172b3a]/45">
                {String(openIndex === null ? 0 : openIndex + 1).padStart(
                  2,
                  "0"
                )}{" "}
                / 06
              </span>
            </div>
          </div>
        </div>

        {/* Original bottom brand detail — intentionally hidden */}
        <div className="hidden mt-7 flex items-center justify-between border-t border-[#172b3a]/10 pt-4">
          <span className="text-[9px] font-bold tracking-[0.16em] text-[#172b3a]/45">
            MAKYN CONSTRUCTION COMPANY LIMITED
          </span>

          <span className="h-1.5 w-1.5 bg-[#bd9143]" />
        </div>
      </div>
    </section>
  );
}
