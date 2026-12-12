import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleCard } from "@/components/article-card";
import { CategoryBadge } from "@/components/category-badge";
import { ReportCTA } from "@/components/report-cta";
import { ShareButtons } from "@/components/share-buttons";
import { casebookYear } from "@/lib/casebook";
import { formatDate, isoDate } from "@/lib/format";
import { launchArtwork } from "@/lib/launch-artwork";
import { getArticleBySlug, getRelatedArticles } from "@/lib/queries";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Scam not found" };
  const artwork = launchArtwork(slug);
  return {
    title: article.title,
    description: article.summary ?? undefined,
    alternates: { canonical: `/scams/${slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary ?? undefined,
      url: `${SITE_URL}/scams/${slug}`,
      publishedTime: article.published_at ?? undefined,
      images: artwork ? [{ url: artwork, width: 1200, height: 630 }] : undefined,
    },
  };
}

function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const related = await getRelatedArticles(article);
  const url = `${SITE_URL}/scams/${slug}`;
  const year = casebookYear(slug);
  const artwork = launchArtwork(slug);
  const body = article.body_html ?? "";
  // Match the exact final action-list element emitted by the reviewed publisher.
  const actions = /<h2>What you can do<\/h2>(<ul>(?:<li>[^<]*<\/li>)+<\/ul>)\s*$/.exec(body);
  const articleBody = actions ? body.slice(0, actions.index) : body;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary ?? undefined,
    datePublished: article.published_at ?? undefined,
    dateModified: article.revised_at ?? article.published_at ?? article.created_at,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: url,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <Link href="/scams" className="text-sm text-muted hover:text-fg">
        ← Back to all scams
      </Link>

      <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_18rem]">
        <article>
          <div className="flex flex-wrap items-center gap-3">
            <CategoryBadge category={article.category} />
            {article.evidence_label && <span className="text-xs text-safe">{article.evidence_label}</span>}
            <time
              dateTime={isoDate(article.published_at ?? article.created_at)}
              className="text-sm text-muted"
            >
              Published {formatDate(article.published_at ?? article.created_at)}
            </time>
            {article.revised_at && (
              <time dateTime={isoDate(article.revised_at)} className="text-sm text-muted">
                Updated {formatDate(article.revised_at)}
              </time>
            )}
          </div>

          {year !== null && (
            <p className="mt-4 text-sm text-safe">
              <Link href={`/casebook/${year}`} className="underline underline-offset-4">{year} Scam Casebook</Link>
              {" · Retrospective. The incident, warning or operation date is identified in the article."}
            </p>
          )}

          <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-3 text-sm text-muted">
            {article.author_credit ?? SITE_NAME}
            {article.region ? ` · ${article.region}` : ""}
            {article.research_as_of ? ` · Research checked ${formatDate(article.research_as_of)}` : ""}
          </p>

          {article.summary && (
            <p className="mt-4 border-l-2 border-warn pl-4 text-lg text-muted">
              {article.summary}
            </p>
          )}

          {actions && (
            <section className="mt-6 rounded-lg border border-safe/40 bg-surface px-5 py-4 sm:px-6" aria-labelledby="action-heading">
              <h2 id="action-heading" className="text-xl font-semibold text-safe">What to do</h2>
              <div className="mt-2 leading-relaxed text-fg [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-2" dangerouslySetInnerHTML={{ __html: actions[1] }} />
            </section>
          )}
          <nav aria-label="Article shortcuts" className="mt-5 flex flex-wrap gap-5 text-sm text-safe">
            <Link href="/resources#act-now" className="underline underline-offset-4">I think I’ve been scammed</Link>
            {article.source_urls.length > 0 && <a href="#article-sources" className="underline underline-offset-4">Sources</a>}
          </nav>

          <div
            className="article-body mt-8"
            dangerouslySetInnerHTML={{ __html: articleBody }}
          />

          {/* Sources */}
          {article.source_urls.length > 0 && (
            <section id="article-sources" className="mt-10 scroll-mt-6 border-t border-line pt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Sources</h2>
              <ul className="mt-3 space-y-2">
                {article.source_urls.map((src) => (
                  <li key={src} className="break-words text-sm">
                    <a
                      href={src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-safe underline underline-offset-2 hover:text-safe-strong"
                    >
                      {hostname(src)}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-8 border-t border-line pt-6">
            <ShareButtons url={url} title={article.title} />
          </div>
        </article>

        {/* Sidebar */}
        <aside className="space-y-6">
          {artwork && <Image src={artwork} alt="" width={1200} height={630} sizes="288px" className="hidden aspect-[2/1] w-full rounded-md object-cover lg:block" />}
          <ReportCTA />
          {related.length > 0 && (
            <section>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
                Related scams
              </h2>
              <div className="space-y-4">
                {related.map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
