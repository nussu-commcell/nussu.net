import Link from "next/link";
import { telegramChannel } from "@/content/telegram";
import type { ReactNode } from "react";
import { Eye, GraduationCap, Landmark, UserPlus, Users, UserRound } from "lucide-react";
import { FEEDBACK_URL } from "@/components/shell/data";
import { Block, Channels, FeatureGrid, GuidePage, LOGO, PHOTOS, PhotoCards, Split, Timeline, channelValue, photoForPath, type Fact } from "@/components/blocks";
import { committeePhotos } from "@/components/pages/media";
import { EVENT_LINES, relatedCommittees, type Committee } from "@/content/committees";
import { posts } from "@/content/blog";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Rich, faqEntries, plain } from "./rich";

const firstSentence = (s: string) => s.slice(0, s.indexOf(". ") + 1) || s;
/** "Telegram NUSSU Student Welfare, 21 and 23 Apr 2026" -> "21 and 23 Apr 2026". */
const viaDate = (via: string) => via.slice(via.lastIndexOf(", ") + 2);

export function CommitteePage({ committee: c }: { committee: Committee }) {
  const path = `/committees/${c.slug}`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Committees", href: "/committees" },
    { label: c.name },
  ];
  const faq = faqEntries(c.faq);
  const isUnit = c.kind === "NUSSU unit";
  const facts: Fact[] = [
    ...(c.cell ? [{ icon: Landmark, label: "Part of", value: c.cell }] : [{ icon: Landmark, label: "Type", value: isUnit ? "NUSSU unit" : "NUSSU committee" }]),
    ...(c.led ? [{ icon: UserRound, label: "Led by", value: c.led }] : []),
    ...(c.overseenBy ? [{ icon: Eye, label: "Overseen by", value: c.overseenBy }] : []),
    { icon: GraduationCap, label: "For", value: c.serves },
  ];
  if (facts.length < 4) facts.push({ icon: Users, label: "Kind", value: isUnit ? "NUSSU unit" : "NUSSU committee" });
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: c.name,
    url: `${SITE_URL}${path}`,
    description: plain(c.intro),
    parentOrganization: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    sameAs: c.links.filter((l) => l.url.startsWith("http")).map((l) => l.url),
  };
  const siblings = relatedCommittees(c.slug);
  const [heroPhoto, secondPhoto] = committeePhotos(c.slug);
  const firstLink = c.links.find((l) => l.url.startsWith("http"));
  const tg = telegramChannel("committee", c.slug);
  const events = c.events.filter((slug) => EVENT_LINES[slug]);

  const activity = (c.activity ?? []).map((a) => {
    const linked = (a.codes ?? []).map((code) => ({ code, post: posts.find((p) => p.code === code) }));
    const label = linked.length ? linked.map((l) => l.post?.date ?? l.code).join(", ") : a.via ? viaDate(a.via) : "";
    const source: ReactNode = (
      <>
        {linked.map((l, i) => (
          <span key={l.code}>
            {i > 0 && ", "}
            {l.post ? <Link href={`/blog/${l.post.slug}`}>Weekly email, {l.post.date}</Link> : l.code}
          </span>
        ))}
        {linked.length > 0 && a.via ? "; " : null}
        {a.via}
      </>
    );
    return {
      label,
      text: (
        <>
          <Rich text={a.text} />
          <br />
          <span style={{ color: "#808080", fontSize: 15 }}>Source: {source}</span>
        </>
      ),
    };
  });

  return (
    <GuidePage
      path={path}
      current="/about"
      crumbs={crumbs}
      schema={[org]}
      hero={{
        eyebrow: isUnit ? "Unit" : "Committee",
        title: c.name,
        lead: <Rich text={firstSentence(c.intro)} />,
        chips: [{ label: isUnit ? "NUSSU unit" : "NUSSU committee", tone: "orange" }, ...(c.cell ? [c.cell] : []), c.short],
        actions: tg
          ? [
              tg,
              firstLink && !/t\.me\//.test(firstLink.url)
                ? { label: firstLink.label, href: firstLink.url, variant: "outline" as const }
                : { label: "All committees", href: "/committees", variant: "outline" as const },
            ]
          : [
              ...(firstLink ? [{ label: firstLink.label, href: firstLink.url }] : []),
              { label: "All committees", href: "/committees" },
            ],
        image: heroPhoto,
        logo: c.logo ? { src: LOGO(c.logo), alt: `${c.name} logo` } : undefined,
      }}
      facts={facts}
      faq={faq}
      related={[
        ...siblings.map((s) => ({ label: s.name, href: `/committees/${s.slug}`, text: plain(firstSentence(s.intro)), image: committeePhotos(s.slug)[0] })),
        { label: "All committees", href: "/committees", text: "The committees, cells and units that make up NUSSU." },
        { label: "About NUSSU", href: "/about", text: "The Executive Committee, funds and constituent clubs." },
      ]}
      relatedTitle="Related"
      cta={{
        title: "Join a team",
        text: c.join,
        primary: { label: "Get involved", href: "/get-involved" },
        secondary: { label: "All committees", href: "/committees" },
        image: PHOTOS.recruitment,
      }}
    >
      <Block id="overview">
        <Split
          image={secondPhoto}
          title="Overview"
         
          points={c.facts.map((f) => <Rich key={f.text} text={f.text} />)}
        >
          <p>
            <Rich text={c.intro} />
          </p>
        </Split>
        <p style={{ color: "#808080", fontSize: 15, margin: 0 }}>
          <Rich text={`See all [NUSSU committees](/committees).`} />
        </p>
      </Block>

      {activity.length > 0 && (
        <Block
          id="recent-activity"
          title="Recent activity"
          tone="tint"
          intro="From NUSSU's weekly emails and official channels, 2024 to 2026. Items link to the weekly issue that carries them; other items name the NUSSU channel and date."
        >
          <Timeline items={activity} />
        </Block>
      )}

      {events.length > 0 && (
        <Block id="events" title="Events">
          <PhotoCards
            columns={events.length >= 3 ? 3 : 2}
            items={events.map((slug) => ({
              title: EVENT_LINES[slug].label,
              text: EVENT_LINES[slug].text,
              image: { ...photoForPath(`/work/${slug}`), alt: `${EVENT_LINES[slug].label} at NUS` },
              href: `/work/${slug}`,
              more: "Read more",
            }))}
          />
        </Block>
      )}

      <Block id="how-to-join" title="How to join" tone={events.length > 0 ? "tint" : "plain"}>
        <FeatureGrid
          columns={2}
          items={[
            { icon: UserPlus, title: "Join the team", text: <Rich text={c.join} /> },
            {
              icon: Users,
              title: "More ways in",
              text: "More ways in are on the Get involved page.",
              href: "/get-involved",
              more: "Get involved",
            },
          ]}
        />
      </Block>

      <Block id="contact" title="Contact">
        <Channels
          items={[
            ...c.links.map((l) => ({ label: l.label, value: channelValue(l.url), href: l.url })),
            { kind: "form" as const, label: "NUSSU feedback form", value: "Online form", href: FEEDBACK_URL },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
