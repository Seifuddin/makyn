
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
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="overflow-hidden bg-[#f7f5f0] px-6 py-12 text-[#172b3a] sm:px-10 lg:px-16 lg:py-14"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-9 bg-[#bd9143]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#98702f]">
                Clients Testimonials
              </span>
            </div>

            <h2
              id="testimonials-heading"
              className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[54px]"
            >
              Built on trust.
              <br />
              <span className="font-normal italic text-[#b28743]">
                Remembered for quality.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#172b3a]/65 md:pb-1">
            Behind every successful project is a relationship
            built on trust, clear communication and a shared
            commitment to excellence.
          </p>
        </div>

        {/* Compact testimonial composition */}
        <div className="grid border-y border-[#172b3a]/15 lg:grid-cols-[1.12fr_0.88fr]">
          {/* Featured testimonial */}
          <article className="relative flex flex-col justify-between py-6 pr-0 lg:min-h-[190px] lg:pr-12">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-semibold tabular-nums text-[#a77c35]">
                01
              </span>
              <span className="h-px w-8 bg-[#bd9143]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#172b3a]/45">
                Residential Construction
              </span>
            </div>

            <blockquote className="my-5 max-w-[650px] font-serif text-lg leading-[1.5] tracking-[-0.025em] text-[#172b3a] sm:text-xl lg:text-[22px]">
              “{testimonials[0].quote}”
            </blockquote>

            <div className="flex items-center gap-3">
              <span className="h-px w-5 bg-[#bd9143]" />
              <span className="text-xs font-semibold">
                {testimonials[0].name}
              </span>
            </div>
          </article>

          {/* Supporting testimonials */}
          <div className="grid border-t border-[#172b3a]/15 lg:border-l lg:border-t-0">
            {testimonials.slice(1).map((testimonial) => (
              <article
                key={testimonial.number}
                className="grid grid-cols-[34px_1fr] gap-3 py-5 first:border-b first:border-[#172b3a]/15 lg:px-7"
              >
                <span className="pt-0.5 text-[10px] font-semibold tabular-nums text-[#a77c35]">
                  {testimonial.number}
                </span>

                <div>
                  <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#172b3a]/45">
                    {testimonial.project}
                  </p>

                  <blockquote className="max-w-md font-serif text-sm leading-[1.6] text-[#172b3a]/85 sm:text-[15px]">
                    “{testimonial.quote}”
                  </blockquote>

                  <p className="mt-3 text-xs font-semibold text-[#172b3a]">
                    {testimonial.name}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Closing detail */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-serif text-base italic text-[#172b3a]/70">
            Every project deserves exceptional care.
          </p>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-xs font-semibold text-[#98702f] transition-colors hover:text-[#172b3a]"
          >
            Let's discuss your project
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
