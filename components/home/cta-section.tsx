
import Image from "next/image";
import Link from "next/link";

export default function CTASection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#172b3a] px-3 py-10 text-white sm:px-5 sm:py-5 lg:px-8 lg:py-6"
    >
      <div className="relative mx-auto max-w-[1400px] overflow-hidden border border-white/15">
        {/* Architectural background */}
        <div className="absolute inset-0">
          <Image
            src="/images/Makynco/IMG-20261113-WA0010.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-[#172b3a]/85" />
        </div>

        {/* CTA content */}
        <div className="relative px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-[#dfba77]" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#dfba77]">
              Let's create something lasting
            </span>
          </div>

          <h2
            id="cta-heading"
            className="max-w-3xl font-serif text-[clamp(1.8rem,4vw,3.5rem)] leading-[1.05] font-medium tracking-[-0.04em]"
          >
            Have a project in mind?
            <span className="ml-2 italic text-[#dfba77]">
              Let's build it.
            </span>
          </h2>

          <p className="mt-2 max-w-2xl text-[12px] leading-[1.7] text-white/65 sm:text-[13px] sm:leading-6">
            From new construction to renovations and finishing works,
            we're ready to bring your vision to life with quality,
            care and dependable workmanship.
          </p>

          {/* CTA buttons */}
          <div className="mt-4 flex flex-row items-center gap-2 sm:gap-3">
            <Link
              href="/contact"
              className="group inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 bg-[#dfba77] px-3 text-[8px] font-bold uppercase tracking-[0.08em] text-[#172b3a] transition-colors duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#172b3a] sm:min-h-[44px] sm:gap-4 sm:px-5 sm:text-[9px] sm:tracking-[0.14em]"
            >
              Start your project
              <span className="text-sm transition-transform duration-300 group-hover:translate-x-1 sm:text-base">
                ↗
              </span>
            </Link>

            <Link
              href="/services"
              className="group inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 border border-white/35 px-3 text-[8px] font-bold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:border-[#dfba77] hover:text-[#dfba77] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfba77] focus-visible:ring-offset-4 focus-visible:ring-offset-[#172b3a] sm:min-h-[44px] sm:gap-4 sm:px-5 sm:text-[9px] sm:tracking-[0.14em]"
            >
              Explore our services
              <span className="text-sm transition-transform duration-300 group-hover:translate-x-1 sm:text-base">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
