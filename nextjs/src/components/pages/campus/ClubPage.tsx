import Link from "next/link";
import { CalendarDays, ClipboardList, GraduationCap, Landmark, Users } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { FEEDBACK_URL } from "@/components/shell/data";
import { Block, Channels, CrestMedia, FeatureGrid, GuidePage, PHOTOS, Points, Split, Steps, channelValue } from "@/components/blocks";
import { clubLogo, clubPhotos, crestPhoto } from "@/components/pages/media";
import { relatedClubs, type Club } from "@/content/clubs";
import { clubEvents } from "@/content/club-events";
import { telegramChannel } from "@/content/telegram";
import { SITE_URL } from "@/lib/site";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const NUSYNC = "https://nusync.nus.edu.sg/club_signup";

/** Source label: host and a short path, for the source pills. */
const sourceLabel = (u: string) => {
  const url = new URL(u);
  const path = url.pathname.replace(/\/$/, "");
  return url.host.replace(/^www\./, "") + (path && path.length < 30 ? path : "");
};

export function ClubPage({ club }: { club: Club }) {
  const path = `/clubs/${club.slug}`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Campus Life", href: "/campus-life" },
    { label: "Clubs", href: "/clubs" },
    { label: club.name },
  ];
  const faq: FaqEntry[] = [
    { q: `What is the ${club.short}?`, a: club.intro },
    {
      q: "Who can take part?",
      a: `${cap(club.serves)}.${club.kind === "open club" ? " Membership is optional." : " Members of the faculty belong to the club automatically."}`,
    },
    { q: "How do I join?", a: club.join },
  ];
  /** The club's own events (content/club-events.json, researched from its site, channel and news), never NUSSU-wide ones. */
  const ownEvents = clubEvents(club.slug);
  const tg = telegramChannel("club", club.slug);
  const siblings = relatedClubs(club.slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: club.name,
    url: `${SITE_URL}${path}`,
    description: club.seo.description,
    parentOrganization: { "@type": "Organization", name: "NUS Students' Union (NUSSU)", url: SITE_URL },
    sameAs: club.links.filter((l) => l.url.startsWith("http")).map((l) => l.url),
  };
  const kindLabel = club.kind === "faculty club" ? "Faculty club" : "Open club";
  const [heroPhoto, secondPhoto] = clubPhotos(club.slug);
  const logo = clubLogo(club.slug, club.name);
  const site = club.links.find((l) => l.url.startsWith("http"));
  const sources = club.sources.filter((u) => u.startsWith("http")).map((u) => ({ label: sourceLabel(u), href: u }));

  return (
    <GuidePage
      path={path}
      current="/campus-life"
      crumbs={crumbs}
      schema={[schema]}
      hero={{
        eyebrow: "Constituent club",
        title: club.name,
        lead: club.intro,
        chips: [{ label: kindLabel, tone: "orange" }, club.short, "NUSSU Council"],
        actions: tg
          ? [tg, site ? { label: site.label, href: site.url, variant: "outline" as const } : { label: "NUSync sign-up", href: NUSYNC, variant: "outline" as const }]
          : [
              ...(site ? [{ label: site.label, href: site.url }] : [{ label: "NUSync sign-up", href: NUSYNC }]),
              { label: "All clubs", href: "/clubs" },
            ],
        image: heroPhoto,
        media: !heroPhoto && logo ? <CrestMedia logo={logo} /> : undefined,
        logo: heroPhoto ? logo : undefined,
      }}
      facts={[
        { icon: Users, label: "Type", value: kindLabel },
        { icon: GraduationCap, label: "For", value: cap(club.serves) },
        { icon: Landmark, label: "Part of", value: "NUS Students' Union" },
        { icon: ClipboardList, label: "Sign up", value: <a href={NUSYNC} target="_blank" rel="noopener">NUSync club sign-up</a> },
      ]}
      faq={faq}
      sources={sources}
      related={[
        ...siblings.map((c) => ({ label: c.name, href: `/clubs/${c.slug}`, text: `For ${c.serves}`, image: clubPhotos(c.slug)[0] ?? crestPhoto(clubLogo(c.slug, c.name)) })),
        { label: "All NUSSU clubs", href: "/clubs", text: "The 14 constituent clubs and how to join a CCA" },
        { label: "About NUSSU", href: "/about", text: "Who runs the Union this year." },
      ]}
      cta={{
        title: "Find your club",
        text: "Browse every group on NUSync, or meet clubs in person at the Student Life Fair.",
        primary: { label: "NUSync club sign-up", href: NUSYNC },
        secondary: { label: "All clubs", href: "/clubs" },
        image: PHOTOS.studentLifeFair2,
      }}
    >
      {club.facts.length > 0 && (
        <Block id="what-it-does">
          <Split image={secondPhoto} title="What it does" points={club.facts.map((f) => f.text)} />
        </Block>
      )}

      {ownEvents.length > 0 ? (
        <Block id="events" title="Events" tone="tint">
          <FeatureGrid
            columns={ownEvents.length === 4 ? 2 : 3}
            items={ownEvents.map((ev) => ({
              icon: CalendarDays,
              title: ev.name,
              text: ev.text,
              chips: ev.when ? [{ label: ev.when, tone: "soft" as const }] : undefined,
              href: ev.href ?? undefined,
            }))}
          />
        </Block>
      ) : club.flagship.length > 0 ? (
        <Block id="events" title="Events" tone="tint">
          <Points columns={club.flagship.length > 2 ? 2 : 1} items={club.flagship.map((f) => f.text)} />
        </Block>
      ) : null}

      <Block id="join" title="How to join">
        <Steps
          items={[
            { title: "Membership", text: club.join },
            {
              title: "Browse NUSync",
              text: (
                <>
                  Browse every group on{" "}
                  <a href={NUSYNC} target="_blank" rel="noopener">
                    NUSync&apos;s club sign-up page
                  </a>
                  .
                </>
              ),
            },
            {
              title: "Meet them in person",
              text: (
                <>
                  Meet clubs in person at the <Link href="/work/student-life-fair">Student Life Fair</Link>.
                </>
              ),
            },
          ]}
        />
      </Block>

      {club.links.length > 0 && (
        <Block id="contact" title="Contact" tone="tint">
          <Channels
            items={[
              ...club.links.map((l) => ({ label: l.label, value: channelValue(l.url), href: l.url })),
              { kind: "form" as const, label: "NUSSU feedback form", value: "Online form", href: FEEDBACK_URL },
            ]}
          />
        </Block>
      )}
    </GuidePage>
  );
}
