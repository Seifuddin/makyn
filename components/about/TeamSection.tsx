import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/hassankombeali",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.8-.1-1.6-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/maktafkinyua?utm_source=qr&bqrl=MWNoZHkzd3Y3N3g3Yg==",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.7" cy="6.5" r=".9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://vm.tiktok.com/ZS95E2VVEauJT-LHJON/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.59-2.6 2.6 2.6 0 0 1 3.36-2.5V9.6a5.7 5.7 0 0 0-.77-.05A5.66 5.66 0 0 0 4.2 15.2a5.66 5.66 0 0 0 5.66 5.66 5.66 5.66 0 0 0 5.66-5.66V8.9a7.35 7.35 0 0 0 4.28 1.38V7.19a4.3 4.3 0 0 1-3.2-1.37Z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/254790112697",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.19 5.07 4.47.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35ZM12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.19 4.23-9.41 9.43-9.41 2.52 0 4.88.98 6.66 2.76a9.35 9.35 0 0 1 2.76 6.66c0 5.19-4.23 9.41-9.43 9.41ZM20.52 3.45A11.8 11.8 0 0 0 12.05 0C5.5 0 .18 5.32.18 11.86c0 2.09.55 4.13 1.59 5.93L0 24l6.37-1.67a11.83 11.83 0 0 0 5.68 1.45h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.4-8.47Z" />
      </svg>
    ),
  },
];

export default function TeamSection() {
  return (
    <section className="bg-[#f7f5f0] px-5 py-24 text-[#172b3a]">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-7 md:grid-cols-[0.8fr_1.2fr] md:gap-10 lg:gap-14">
          {/* CEO portrait */}
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="absolute -bottom-3 -left-3 h-2/3 w-2/3 border border-[#bd9143]/70" />

            <div className="relative aspect-[4/4.2] overflow-hidden bg-[#e5e0d5]">
              <Image
                src="/images/Makynco/IMG-20261113-WA0071.jpg"
                alt="Chief Executive Officer of Makyn Construction Company Limited"
                fill
                sizes="(max-width: 768px) 90vw, 35vw"
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#172b3a]/65 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4">
                <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#d5b16b]">
                  Leadership
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Makyn Construction
                </p>
              </div>
            </div>
          </div>

          {/* CEO details */}
          <div className="py-1">
            <p className="mb-3 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#bd9143] sm:text-xs">
              <span className="h-px w-7 bg-[#bd9143]" />
              Meet our leadership
            </p>

            <h2 className="font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.04em] sm:text-4xl lg:text-[2.8rem]">
              Leadership with
              <span className="block font-normal italic text-[#bd9143]">
                purpose and vision.
              </span>
            </h2>

            <div className="mt-5 border-l-2 border-[#bd9143] pl-4">
              {/* Replace with the CEO's actual name */}
              <h3 className="text-lg font-semibold sm:text-xl">
                Chief Executive Officer
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[#172b3a]/55">
                Makyn Construction Company Limited
              </p>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#172b3a]/70">
              At Makyn, our focus is on turning our clients' ideas into
              practical, well-considered spaces. We value integrity, thoughtful
              planning, quality workmanship, and relationships built on trust.
            </p>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#172b3a]/70">
              Every project is an opportunity to listen, collaborate, and work
              towards results that reflect our clients' vision and needs.
            </p>

            {/* Social links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#172b3a]/50">
                Connect
              </span>

              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${social.name}`}
                  title={social.name}
                  className="group flex h-10 w-10 items-center justify-center border border-[#172b3a]/15 bg-white text-[#172b3a] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#bd9143] hover:bg-[#172b3a] hover:text-[#d5b16b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bd9143] focus-visible:ring-offset-2"
                >
                  <span className="h-[17px] w-[17px]">
                    {social.icon}
                  </span>
                </a>
              ))}

              <Link
                href="/contact"
                className="hidden ml-auto inline-flex items-center gap-2 border-b border-[#bd9143] pb-1 text-xs font-semibold transition-colors hover:text-[#bd9143] sm:text-sm"
              >
                Contact us
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}