import Link from "next/link";
import { ClipboardList, GraduationCap, Landmark, Users } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { FEEDBACK_URL } from "@/components/shell/data";
import { Block, Channels, CrestMedia, GuidePage, PHOTOS, PhotoCards, Points, Split, Steps, channelValue, photoForPath } from "@/components/blocks";
import { clubLogo, clubPhotos, crestPhoto } from "@/components/pages/media";
import { relatedClubs, type Club } from "@/content/clubs";
import { workBySlug } from "@/content/work";
import { SITE_URL } from "@/lib/site";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const workName: Record<string, string> = {
  "rag-flag": "RAG & Flag",
  "student-life-fair": "Student Life Fair",
  "supernova": "Supernova",
  "union-camp": "Union Camp",
  "exam-welfare-pack": "Exam Welfare Pack",
  "freshman-welfare-gift": "Freshman Welfare Gift",
};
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
  const events = club.events.filter((s) => workBySlug(s));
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
        actions: [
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
        ...events.map((s) => ({ label: workName[s] ?? s, href: `/work/${s}`, text: "NUSSU event" })),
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
          <Split image={secondPhoto} title="What it does" chips={[{ label: club.short, tone: "blue" }]} points={club.facts.map((f) => f.text)} />
        </Block>
      )}

      {(club.flagship.length > 0 || events.length > 0) && (
        <Block id="events" title="Events" tone="tint" intro={club.flagship.length > 0 ? undefined : `NUSSU events the ${club.short} takes part in.`}>
          {club.flagship.length > 0 && <Points columns={club.flagship.length > 2 ? 2 : 1} items={club.flagship.map((f) => f.text)} />}
          {events.length > 0 && (
            <PhotoCards
              columns={events.length === 1 ? 3 : events.length >= 3 ? 3 : 2}
              items={events.map((s) => ({
                title: workName[s] ?? s,
                image: photoForPath(`/work/${s}`),
                chips: [{ label: "NUSSU event", tone: "orange" as const }],
                href: `/work/${s}`,
                more: "Read more",
              }))}
            />
          )}
        </Block>
      )}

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
              { kind: "form" as const, label: "NUSSU feedback form", value: "In the footer of every page", href: FEEDBACK_URL },
            ]}
          />
        </Block>
      )}
    </GuidePage>
  );
}
