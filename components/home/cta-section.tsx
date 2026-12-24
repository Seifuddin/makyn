
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#101f2b] px-6 py-14 text-center text-white">

      {/* Subtle gold accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,154,69,0.15),transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-3xl">

        <h3 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          Together, We Build Better.
        </h3>

        <p className="mb-5 mt-3 text-sm text-white/70">
          Every great project begins with a vision. Let Makyn Construction
          bring yours to life through quality workmanship, reliable service
          and lasting construction solutions.
        </p>

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="rounded-full bg-[#c99a45] px-6 py-2.5 text-sm font-medium text-[#172b3a] transition hover:bg-[#dfba77]"
          >
            Start Your Project
          </Link>

          <Link
            href="/services"
            className="rounded-full border border-white/20 px-6 py-2.5 text-sm text-white/70 transition hover:border-[#dfba77] hover:text-[#dfba77]"
          >
            Explore Our Services
          </Link>
        </div>

        <p className="mt-5 text-[10px] text-white/40">
          Quality • Reliability • Lasting Workmanship
        </p>

      </div>
    </section>
  );
}
