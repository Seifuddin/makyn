
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getHomepageArticles } from "@/lib/blog";

export default function HomepageArticles() {
  const articles = getHomepageArticles(3);

  if (!articles.length) return null;

  return (
    <section
      aria-labelledby="journal-heading"
      className="bg-[#f7f6f2] px-5 py-14 text-[#172b3a] sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-11 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="text-xl font-semibold leading-none text-[#c99a45]">
                05
              </span>
              <span className="h-px w-7 bg-[#c99a45]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#172b3a]/60">
                The Journal
              </p>
            </div>

            <h2
              id="journal-heading"
              className="max-w-xl text-[clamp(1.8rem,4vw,2.7rem)] leading-[1.1] font-semibold tracking-[-0.035em]"
            >
              Notes from the{" "}
              <span className="text-[#a47d37]">
                building site.
              </span>
            </h2>
          </div>

          <Link
            href="/blog"
            className="group inline-flex w-fit items-center gap-2 border-b border-[#c99a45] pb-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors hover:text-[#a47d37]"
          >
            View all articles
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Article Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="group rounded flex h-full flex-col overflow-hidden border border-[#172b3a]/10 bg-white transition-shadow duration-300 hover:shadow-lg hover:shadow-[#172b3a]/[0.07]"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="flex h-full flex-col"
              >
                {/* Image */}
                <div className="relative aspect-[20/10] overflow-hidden bg-[#e8e3d9]">
                  <Image
                    src={article.image}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  <span className="absolute left-4 top-4 bg-[#172b3a] px-2 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#dfba77]">
                    {article.category}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-3">
                  <div className="mb-3 flex items-center gap-3 text-[10px] uppercase tracking-[0.15em] text-[#172b3a]/55">
                    <span>{article.date}</span>
                    <span className="h-px w-5 bg-[#c99a45]" />
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="text-lg leading-[1.25] font-semibold tracking-[-0.025em] transition-colors group-hover:text-[#a47d37] sm:text-xl">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#172b3a]/70">
                    {article.description}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#172b3a] transition-colors group-hover:text-[#a47d37]">
                    Read article
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
