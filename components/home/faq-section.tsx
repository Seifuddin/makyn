
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";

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
      className="relative overflow-hidden bg-[#f7f6f2] px-5 py-14 text-[#172b3a] sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-9 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">

          {/* INTRODUCTION */}
          <div className="relative lg:sticky lg:top-24 lg:self-start">

            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#c99a45]" />

              <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#a47d37]">
                Frequently Asked Questions
              </p>
            </div>

            <h2
              id="faq-heading"
              className="max-w-md text-3xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-[2.8rem]"
            >
              Everything you need
              <span className="block text-[#a47d37]">
                to know before building.
              </span>
            </h2>

            <p className="mt-4 max-w-sm text-[13px] leading-6 text-[#172b3a]/65">
              Planning a construction project comes with important
              questions. Find helpful information about our services,
              quotations and working with Makyn.
            </p>

            {/* CONTACT PROMPT */}
            <div className="mt-7 max-w-sm border-t border-[#172b3a]/15 pt-5">

              <p className="text-sm font-semibold text-[#172b3a]">
                Still have questions?
              </p>

              <p className="mt-1 text-xs leading-5 text-[#172b3a]/60">
                Our team is ready to discuss your construction plans.
              </p>

              <Link
                href="/contact"
                className="group mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#a47d37] transition-colors duration-300 hover:text-[#172b3a]"
              >
                Talk to our team

                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

            </div>

            {/* DECORATIVE DETAIL */}
            <div className="pointer-events-none absolute right-0 top-0 hidden h-24 w-24 border-r border-t border-[#c99a45]/25 lg:block" />

          </div>

          {/* FAQ ACCORDION */}
          <div className="relative">

            <div className="mb-3 flex items-center justify-between border-b border-[#172b3a]/15 pb-3">

              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#172b3a]/45">
                Questions & Answers
              </span>

              <span className="text-[10px] tabular-nums text-[#172b3a]/45">
                06 Questions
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
                    className={`border-b transition-colors duration-300 ${
                      isOpen
                        ? "border-[#c99a45]/60"
                        : "border-[#172b3a]/10"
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
                        className="group flex w-full items-center gap-4 py-5 text-left"
                      >

                        {/* NUMBER */}
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center text-[10px] font-semibold tabular-nums transition-colors duration-300 ${
                            isOpen
                              ? "bg-[#172b3a] text-[#dfba77]"
                              : "bg-[#172b3a]/[0.045] text-[#a47d37] group-hover:bg-[#172b3a]/[0.09]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* QUESTION */}
                        <span
                          className={`flex-1 text-[13px] font-semibold leading-5 transition-colors duration-300 sm:text-[14px] ${
                            isOpen
                              ? "text-[#a47d37]"
                              : "text-[#172b3a] group-hover:text-[#a47d37]"
                          }`}
                        >
                          {faq.question}
                        </span>

                        {/* TOGGLE */}
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-300 ${
                            isOpen
                              ? "rotate-180 border-[#c99a45] bg-[#c99a45] text-[#172b3a]"
                              : "border-[#172b3a]/10 text-[#172b3a]/55 group-hover:border-[#c99a45] group-hover:text-[#a47d37]"
                          }`}
                        >
                          <ChevronDown size={16} strokeWidth={1.7} />
                        </span>

                      </button>
                    </h3>

                    {/* ANSWER */}
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      hidden={!isOpen}
                      className="pb-5 pl-12 pr-8"
                    >
                      <div className="max-w-xl border-l-2 border-[#c99a45] pl-4">

                        <p className="text-[12px] leading-[1.8] text-[#172b3a]/65 sm:text-[13px]">
                          {faq.answer}
                        </p>

                      </div>
                    </div>

                  </article>
                );
              })}
            </div>

            {/* BOTTOM DETAIL */}
            <div className="mt-5 flex items-center justify-between">

              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#172b3a]/40">
                Makyn Construction Company Limited
              </span>

              <span className="text-[10px] tabular-nums text-[#172b3a]/45">
                {String(openIndex === null ? 0 : openIndex + 1).padStart(2, "0")} / 06
              </span>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
