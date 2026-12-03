import Link from "next/link";
import { Page } from "@/components/shell/Page";
import { Breadcrumbs, Button, CardGrid, EntityCard, JsonLd, PageIntro, RelatedLinks, Section, breadcrumbSchema } from "@/components/ds";
import { monthName, postsInYear, shortDate, type BlogPost, posts as allPosts } from "@/content/blog";
import { itemsFor, type BroadcastItem } from "@/content/broadcast-items";
import { workBySlug } from "@/content/work";
import { SITE_URL } from "@/lib/site";
import s from "./Archive.module.css";

const WORK_NAMES: Record<string, string> = {
  "rag-flag": "RAG & Flag",
  "union-camp": "Union Camp",
  supernova: "Supernova",
  "student-life-fair": "Student Life Fair",
  "exam-welfare-pack": "Exam Welfare Pack",
  "freshman-welfare-gift": "Freshman Welfare Gift",
};

export const EVENT_YEARS = [2024, 2025, 2026] as const;

type Row = { post: BlogPost; item: BroadcastItem };
type Month = { name: string; rows: Row[] };

const byMonth = (rows: Row[]): Month[] => {
  const out: Month[] = [];
  for (const r of rows) {
    const name = monthName(r.post.iso);
    const last = out[out.length - 1];
    if (last && last.name === name) last.rows.push(r);
    else out.push({ name, rows: [r] });
  }
  return out;
};

export function yearSummary(year: number) {
  const issues = postsInYear(year).slice().sort((a, b) => a.iso.localeCompare(b.iso));
  const fresh: Row[] = [];
  const workIssues = new Map<string, Set<string>>();
  for (const post of issues) {
    for (const item of itemsFor(post.code)) {
      for (const w of item.work ?? []) {
        if (!workIssues.has(w.href)) workIssues.set(w.href, new Set());
        workIssues.get(w.href)!.add(post.code);
      }
      if (!item.repeat) fresh.push({ post, item });
    }
  }
  const nussu = fresh.filter((r) => r.item.kind === "NUSSU body");
  const others = fresh.filter((r) => r.item.kind !== "NUSSU body" && r.item.sec !== "recruitment");
  return { issues, nussu, others, workIssues };
}

function RowList({ rows }: { rows: Row[] }) {
  return (
    <ul className={s.list}>
      {rows.map(({ post, item }) => (
        <li key={`${post.code}-${item.id}`} className={s.row}>
          <span className={s.when}>{shortDate(post.iso).replace(/ \d{4}$/, "")}</span>
          <span className={s.what}>
            <Link href={`/blog/${post.slug}#${item.id}`} className={s.link}>
              {item.title}
            </Link>
            <span className={s.sub}>
              {[item.org, item.sec === "recruitment" ? "Recruitment" : item.dates].filter(Boolean).join(", ")}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Months({ months }: { months: Month[] }) {
  return (
    <div className={s.months}>
      {months.map((m) => (
        <div key={m.name} className={s.month}>
          <h3 className={s.monthName}>{m.name}</h3>
          <RowList rows={m.rows} />
        </div>
      ))}
    </div>
  );
}

/** /events/<year>: what NUSSU and NUS student groups announced that year, from the weekly issues. */
export function EventsYear({ year }: { year: number }) {
  const { issues, nussu, others, workIssues } = yearSummary(year);
  const path = `/events/${year}`;
  const crumbs = [{ label: "Home", href: "/" }, { label: "Campus Life", href: "/campus-life" }, { label: "Events", href: "/events" }, { label: String(year) }];
  const workCards = [...workIssues.entries()]
    .map(([href, set]) => ({ slug: href.replace("/work/", ""), n: set.size }))
    .filter((w) => workBySlug(w.slug))
    .sort((a, b) => b.n - a.n)
    .slice(0, 4);
  const first = issues[0];
  const last = issues[issues.length - 1];
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `NUS events ${year}`,
    url: `${SITE_URL}${path}`,
    inLanguage: "en-SG",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: nussu.filter((r) => r.item.sec !== "recruitment").slice(0, 50).map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: r.item.title,
        url: `${SITE_URL}/blog/${r.post.slug}#${r.item.id}`,
      })),
    },
  };
  const otherYears = EVENT_YEARS.filter((y) => y !== year);
  return (
    <Page laptop current="/campus-life">
      <JsonLd data={[breadcrumbSchema(crumbs, path), schema]} />
      <PageIntro
        variant="article"
        eyebrow="Campus Life"
        title={`NUS Events ${year}`}
        lead={`${nussu.length} items from NUSSU and ${others.length} events from clubs, halls, student groups and NUS offices, taken from ${issues.length} weekly issues sent between ${shortDate(first.iso)} and ${shortDate(last.iso)}.`}
        breadcrumbs={<Breadcrumbs items={crumbs} />}
        actions={
          <>
            {otherYears.map((y) => (
              <Button key={y} href={`/events/${y}`} variant="outline">
                {`Events ${y}`}
              </Button>
            ))}
          </>
        }
      />

      {workCards.length > 0 && (
        <Section name="Signature" top="none">
          <CardGrid columns={workCards.length === 3 ? 3 : 2}>
            {workCards.map(({ slug, n }) => {
              const w = workBySlug(slug)!;
              return (
                <EntityCard
                  key={slug}
                  href={`/work/${slug}`}
                  title={WORK_NAMES[slug] ?? w.title.trim()}
                  text={`Mentioned in ${n} ${n === 1 ? "issue" : "issues"} in ${year}.`}
                  tag="NUSSU event"
                  image={{ src: w.cover.src, alt: w.cover.alt, position: "center" }}
                />
              );
            })}
          </CardGrid>
        </Section>
      )}

      <Section name="From NUSSU" top={workCards.length ? "default" : "none"}>
        <Months months={byMonth(nussu)} />
      </Section>

      <Section name="Other events">
        <Months months={byMonth(others)} />
      </Section>

      <Section name="Issues">
        <ul className={s.issues}>
          {issues.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className={s.link}>
                {shortDate(p.iso)}
              </Link>
              {p.label && <span className={s.sub}>{p.label}</span>}
            </li>
          ))}
        </ul>
      </Section>

      <RelatedLinks
        links={[
          { label: "Events", href: "/events", text: "RAG & Flag, Union Camp, Supernova and other NUSSU events" },
          { label: "Blog", href: "/blog", text: `All ${allPosts.length} weekly issues` },
          ...otherYears.map((y) => ({ label: `NUS Events ${y}`, href: `/events/${y}` })),
          { label: "Clubs", href: "/clubs", text: "The 14 constituent clubs" },
        ]}
        bottom="default"
      />
    </Page>
  );
}
