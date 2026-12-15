import Image from "next/image";
import Link from "next/link";
import { getHomepageArticles } from "@/lib/blog";

export default function HomepageArticles() {
  const articles = getHomepageArticles(3);
  const [lead, ...rest] = articles;

  if (!lead) return null;

  return (
    <section
      aria-labelledby="journal-heading"
      className="relative overflow-hidden bg-[#f7f5f0] px-5 py-20 text-[#172b3a] sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 sm:flex-row sm:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="font-serif text-2xl leading-none text-[#bd9143] sm:text-3xl">
                05
              </span>
              <span className="h-px w-8 bg-[#bd9143]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#172b3a]/65">
                The Journal
              </p>
            </div>

            <h2
              id="journal-heading"
              className="max-w-xl font-serif text-[clamp(2rem,4.5vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em] [text-wrap:balance]"
            >
              Notes from the{" "}
              <span className="font-normal italic text-[#a47d37]">
                building site.
              </span>
            </h2>
          </div>

          <Link
            href="/blog"
            className="group inline-flex items-center gap-3 border-b border-[#bd9143] pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#172b3a] transition-colors hover:text-[#a47d37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bd9143] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5f0]"
          >
            View all articles
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            >
              ↗
            </span>
          </Link>
        </div>

        {/* Lead article + two supporting articles */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Lead — cols 1-7 */}
          <article className="group lg:col-span-7">
            <Link href={`/blog/${lead.slug}`} className="block">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#e8e3d9]">
                <Image
                  src={lead.image}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span className="absolute top-4 left-4 bg-[#172b3a] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d5b16b]">
                  {lead.category}
                </span>
              </div>

              <div className="mt-5">
                <div className="mb-3 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#172b3a]/55">
                  <span>{lead.date}</span>
                  <span className="h-px w-6 bg-[#bd9143]" />
                  <span>{lead.readTime}</span>
                </div>

                <h3 className="max-w-xl font-serif text-2xl leading-[1.15] font-semibold tracking-[-0.02em] [text-wrap:balance] sm:text-3xl">
                  {lead.title}
                </h3>

                <p className="mt-3 max-w-lg text-[15px] leading-7 text-[#172b3a]/70 [text-wrap:pretty]">
                  {lead.description}
                </p>

                <span className="mt-5 inline-flex items-center gap-3 border-b border-[#bd9143] pb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#172b3a] transition-colors group-hover:text-[#a47d37]">
                  Read article
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  >
                    ↗
                  </span>
                </span>
              </div>
            </Link>
          </article>

          {/* Supporting — cols 9-12, stacked */}
          <div className="flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
            {rest.map((article) => (
              <article key={article.slug} className="group">
                <Link href={`/blog/${article.slug}`} className="block">
                  <div className="flex gap-4">
                    <div className="relative aspect-square w-24 shrink-0 overflow-hidden bg-[#e8e3d9] sm:w-28">
                      <Image
                        src={article.image}
                        alt=""
                        fill
                        sizes="112px"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a47d37]">
                        {article.category}
                      </p>

                      <h3 className="mt-1.5 font-serif text-lg leading-[1.2] font-semibold tracking-[-0.01em] [text-wrap:balance]">
                        {article.title}
                      </h3>

                      <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#172b3a]/55">
                        {article.readTime}
                      </p>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}