
"use client";

import {
  Building2,
  HardHat,
  Users,
  Award,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Landmark,
} from "lucide-react";
import Link from "next/link";

const stats = [
  {
    icon: Building2,
    number: "20+",
    label: "Projects Completed",
    description: "From initial plans to completed structures.",
    color: "bg-[#F0E7D8] text-[#92703C]",
    index: "01",
  },
  {
    icon: HardHat,
    number: "10+",
    label: "Years of Experience",
    description: "Knowledge shaped through construction work.",
    color: "bg-[#E5E9E8] text-[#536D69]",
    index: "02",
  },
  {
    icon: Users,
    number: "20+",
    label: "Happy Clients",
    description: "Built on trust and lasting relationships.",
    color: "bg-[#E9E5DD] text-[#85704E]",
    index: "03",
  },
  {
    icon: Award,
    number: "100%",
    label: "Commitment to Quality",
    description: "Attention to detail at every stage.",
    color: "bg-[#EEE7DB] text-[#967344]",
    index: "04",
  },
];

const trustBadges = [
  { icon: ShieldCheck, label: "Quality Assured" },
  { icon: Landmark, label: "Built to Last" },
  { icon: Users, label: "Client Focused" },
];

export default function StatsCounter() {
  return (
    <section
      aria-label="Makyn company statistics"
      className="relative isolate overflow-hidden bg-[#172b3a] px-5 py-12 text-white sm:px-8 md:py-14 lg:px-12 lg:py-16"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 -z-20 scale-105 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/Makynco/IMG-20261113-WA0010.jpg')",
        }}
      />

      {/* Dark overlays */}
      <div className="absolute inset-0 -z-10 bg-[#101f2b]/95" />
      <div className="absolute inset-0 -z-10 bg-black/15" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-8 text-center md:mb-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#d5b16b]" />
            <span className="text-[10px] font-semibold tracking-[0.18em] text-white/75">
              THE MAKYN DIFFERENCE
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Experience you can
            <span className="block text-[#d5b16b]">
              build on.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/65">
            A record of dependable workmanship, lasting relationships and an
            unwavering commitment to quality in every project we undertake.
          </p>

          <div className="mx-auto mt-4 h-0.5 w-16 rounded-full bg-[#c99a45]" />
        </div>

        {/* Main content */}
        <div className="grid items-stretch gap-4 lg:grid-cols-5">

          {/* Featured card */}
<div className="group relative hidden overflow-hidden rounded-2xl border border-white/15 bg-[#213747]/90 p-5 sm:p-6 lg:col-span-2 lg:block">            <div className="relative z-10">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#c99a45]/20">
                <Building2 className="h-5 w-5 text-[#dfba77]" />
              </div>

              <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#dfba77]">
                Our track record
              </p>

              <h3 className="max-w-sm font-serif text-2xl font-medium leading-tight text-white sm:text-3xl">
                Creating structures.
                <span className="block italic text-[#dfba77]">
                  Building confidence.
                </span>
              </h3>

              <p className="mt-3 max-w-sm text-xs leading-[1.8] text-white/65 sm:text-sm">
                Every project represents our commitment to craftsmanship,
                integrity and results that stand the test of time.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href="/projects"
                  className="group/link flex items-center gap-2 rounded-full bg-[#d5b16b] px-5 py-2.5 text-xs font-semibold text-[#172b3a] transition-colors duration-300 hover:bg-white"
                >
                  Explore Projects
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                </Link>

                <Link
                  href="/about"
                  className="rounded-full border border-white/20 bg-white/[0.06] px-5 py-2.5 text-xs font-medium text-white transition-colors duration-300 hover:bg-white/[0.12]"
                >
                  About Us
                </Link>
              </div>
            </div>

            {/* Decorative accent */}
            <div className="pointer-events-none absolute -bottom-12 -right-8 h-40 w-40 rounded-full border border-white/[0.07] transition-transform duration-700 group-hover:scale-110" />
            <div className="pointer-events-none absolute -bottom-6 -right-2 h-28 w-28 rounded-full border border-[#c99a45]/20" />
          </div>

          {/* Statistics cards */}
          <div className="grid grid-cols-2 gap-3 lg:col-span-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <article
                  key={stat.index}
                  className="group min-w-0 rounded-xl border border-white/[0.12] bg-white/[0.07] p-3 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.11] sm:p-4"
                >
                  <div
                    className={`mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg ${stat.color} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  <p className="break-words font-serif text-2xl font-medium leading-none tracking-tight text-[#dfba77] sm:text-3xl">
                    {stat.number}
                  </p>

                  <h3 className="mt-2 text-[10px] font-semibold leading-4 text-white sm:text-xs">
                    {stat.label}
                  </h3>

                  <p className="mt-1 text-[9px] leading-relaxed text-white/50 sm:text-[10px]">
                    {stat.description}
                  </p>

                  <div className="mt-3 h-px w-7 bg-[#c99a45] transition-all duration-500 group-hover:w-12" />
                </article>
              );
            })}
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/15 pt-5 sm:gap-x-10">
          {trustBadges.map((badge) => {
            const Icon = badge.icon;

            return (
              <div
                key={badge.label}
                className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-wider text-white/55"
              >
                <Icon className="h-3.5 w-3.5 text-[#d5b16b]" />
                <span>{badge.label}</span>
              </div>
            );
          })}
        </div>

        {/* Brand signature */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-5 bg-[#c99a45]" />
            <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-white/45">
              MAKYN CONSTRUCTION COMPANY LIMITED
            </p>
          </div>

          <p className="text-[8px] font-medium uppercase tracking-[0.16em] text-white/35">
            Built with purpose. Made to endure.
          </p>
        </div>
      </div>
    </section>
  );
}
