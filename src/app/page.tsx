import Link from "next/link";
import Image from "next/image";

import { getLatestPublished, type ArticleWithCategory } from "@/lib/queries";
import { launchArtwork } from "@/lib/launch-artwork";

export const dynamic = "force-dynamic";

const warnings = [
  {
    who: "People affected by the Queensland Justice incident",
    advice: "See which services are involved and how to get help.",
    source: "Queensland Justice",
    url: "https://www.justice.qld.gov.au/about-us/privacy/cyber-security-incident",
    detail: "Updated 12 Dec 2026",
  },
  {
    who: "Bank customers and air travellers",
    advice: "Find support through your bank app or your airline’s official site.",
    source: "Google",
    url: "https://blog.google/innovation-and-ai/technology/safety-security/fraud-scams-advisory-december-2026/",
    detail: "10 Dec 2026",
  },
  {
    who: "Everyday Rewards members in Australia",
    advice: "Open the Everyday Rewards app directly to check unexpected messages about your account.",
    source: "Woolworths Group",
    url: "https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/woolworths-group-cyber-incident-update.html",
    detail: "Checked 12 Dec 2026",
  },
];

function Feature({ article, lead = false }: { article: ArticleWithCategory; lead?: boolean }) {
  const art = launchArtwork(article.slug);
  return (
    <article className={lead ? "space-y-4" : "border-b border-line py-5 first:pt-0 last:border-0"}>
      <Link
        href={`/scams/${article.slug}`}
        className={lead ? "group block" : "group flex flex-col gap-5 min-[380px]:flex-row"}
      >
        {art && (
          <Image
            src={lead ? art : `${art.slice(0, -4)}-thumb.jpg`}
            alt=""
            width={lead ? 1200 : 256}
            height={lead ? 630 : 256}
            sizes={lead ? "(min-width: 1024px) 50vw, 90vw" : "128px"}
            className={lead ? "mb-5 aspect-[2/1] w-full rounded-md object-cover" : "size-28 shrink-0 rounded-md object-cover lg:size-32"}
          />
        )}
        <div>
          {article.category && <p className="text-xs font-semibold uppercase tracking-widest text-safe">{article.category.name}</p>}
          <h3 className={lead ? "mt-2 text-3xl font-semibold leading-tight tracking-tight group-hover:text-safe sm:text-4xl" : "mt-2 text-xl font-semibold leading-tight tracking-tight group-hover:text-safe sm:text-2xl"}>
            {article.title}
          </h3>
          {(lead || !art) && article.summary && <p className="mt-3 leading-relaxed text-muted">{article.summary}</p>}
          {article.region && <p className="mt-3 text-xs text-muted">{article.region}</p>}
        </div>
      </Link>
    </article>
  );
}

export default async function HomePage() {
  const [lead, ...stories] = await getLatestPublished(3);
  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-10">
      <section className="grid items-start gap-10 py-12 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-14" aria-labelledby="hero-title">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.17em] text-safe">Free digital safety advice</p>
          <h1 id="hero-title" className="mt-6 text-5xl font-semibold leading-[1.04] tracking-[-.06em] sm:text-6xl xl:text-7xl">
            Protect yourself<br /><em className="editorial-serif font-normal text-safe">online.</em>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
            Keep your accounts safe, check the latest warnings and learn from real scams around the world.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link href="/safety-checklist" className="rounded-md bg-safe px-6 py-4 text-sm font-semibold text-ink hover:bg-safe-strong">
              Safety checklist <span aria-hidden="true"> →</span>
            </Link>
            <Link href="/resources#act-now" className="py-2 text-sm font-semibold underline underline-offset-8 hover:text-safe">
              I think I’ve been scammed <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>
        <aside className="rounded-xl border border-line bg-surface p-5 sm:px-6" aria-labelledby="warnings-title">
          <h2 id="warnings-title" className="text-xl font-semibold tracking-tight">Current warnings</h2>
          <ul className="mt-4 divide-y divide-line border-t border-line">
            {warnings.map((warning) => (
              <li key={warning.url} className="py-4 last:pb-0">
                <h3 className="font-semibold">{warning.who}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{warning.advice}</p>
                <p className="mt-2 text-xs text-muted">
                  <a href={warning.url} className="font-semibold text-safe underline-offset-4 hover:underline">
                    {warning.source} <span aria-hidden="true">↗</span>
                  </a>
                  {" · "}{warning.detail}
                </p>
              </li>
            ))}
          </ul>
        </aside>
      </section>
      <section className="border-t border-line py-8" aria-labelledby="latest-title">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 id="latest-title" className="text-3xl font-semibold tracking-tight">Scam stories</h2>
          <Link href="/scams" className="py-2 text-sm font-semibold text-safe hover:underline">All stories <span aria-hidden="true">→</span></Link>
        </div>
        {lead ? (
          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            <Feature article={lead} lead />
            {stories.length > 0 && <div>{stories.map(article => <Feature key={article.id} article={article} />)}</div>}
          </div>
        ) : (
          <p className="text-muted">Published stories will appear here.</p>
        )}
      </section>
    </div>
  );
}
