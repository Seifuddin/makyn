
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f6f2] text-[#172b3a]">

      {/* Architectural photograph */}
      <div
        className="
          absolute inset-0 lg:left-[41%]
          lg:[clip-path:polygon(10%_0,100%_0,100%_100%,0_100%)]
        "
      >
        <Image
          src="/images/planning.jpg"
          alt="Makyn Construction building project"
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 59vw"
          className="object-cover object-center"
        />

        {/* Mobile image contrast */}
        <div className="absolute inset-0 bg-[#101f2b]/65 lg:bg-[#101f2b]/20" />

        {/* Desktop image depth */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#101f2b]/30 via-transparent to-[#101f2b]/10 lg:block" />

        {/* Photograph signature */}
        <div className="absolute bottom-7 right-8 hidden items-center gap-3 text-white sm:flex">
          <span className="h-px w-8 bg-[#dfba77]" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.25em]">
            Built with purpose
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[510px] max-w-[1600px] items-center px-5 py-12 sm:px-10 lg:min-h-[490px] lg:px-16 lg:py-14">

        <div className="w-full max-w-[570px]">

          {/* Brand identification */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#c99a45]" />
            <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#dfba77] lg:text-[#a47d37]">
              MAKYN CONSTRUCTION COMPANY
            </span>
          </div>

          {/* Main headline */}
          <h1 className="max-w-[540px] font-serif text-[clamp(2.65rem,5.5vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-white lg:text-[#172b3a]">
            Building with purpose.
            <span className="mt-2 block font-normal italic text-[#dfba77] lg:text-[#b4873d]">
              Creating structures that last.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-[440px] text-[13px] leading-[1.85] text-white/80 sm:text-sm lg:text-[#53616a]">
            Makyn Construction Company Limited delivers professional
            building construction, residential and commercial projects,
            renovations and finishing services across Kenya, with a
            commitment to quality workmanship and lasting value.
          </p>

          {/* Actions */}
          <div className="mt-7 flex items-center gap-3">
            <Link
              href="/contact"
              className="
                inline-flex min-h-11 items-center justify-center gap-3
                bg-[#c99a45] px-5 text-[11px] font-bold text-[#172b3a]
                transition-all duration-300 hover:bg-[#dfba77]
                sm:px-6
              "
            >
              Start a Project
              <span aria-hidden="true">↗</span>
            </Link>

            <Link
              href="/projects"
              className="
                inline-flex min-h-11 items-center justify-center gap-3
                border border-white/70 px-5 text-[11px] font-semibold
                text-white transition-all duration-300
                hover:border-[#dfba77] hover:bg-white/10
                lg:border-[#172b3a]/30 lg:text-[#172b3a]
                lg:hover:bg-white/60 sm:px-6
              "
            >
              Explore Projects
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Compact brand signature */}
          <div className="mt-9 flex items-center gap-3">
            <span className="h-px w-8 bg-[#c99a45]" />
            <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/70 lg:text-[#778087]">
              Building with purpose. Delivering with excellence.
            </span>
          </div>

        </div>
      </div>

      {/* Architectural gold accent */}
      <div className="absolute bottom-0 left-0 z-20 h-[3px] w-20 bg-[#c99a45]" />

    </section>
  );
}
