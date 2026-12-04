import { CalendarDays, Clock, MapPin, Tag, UsersRound } from "lucide-react";
import { Block, BodyText, FeatureGrid, Gallery, GuidePage, photoForPath } from "@/components/blocks";
import { work, type WorkItem } from "@/content/work";
import { pageInfo } from "@/content/pages";
import { SEO } from "@/lib/seo";

/** Body paragraphs without the empty spacer lines. A paragraph that opens with "<strong>Label.</strong>" becomes its own section. */
function sections(body: string[]) {
  const paras = body.filter((h) => h.replace(/<br\s*\/?>|&nbsp;/g, "").trim() !== "");
  const [intro, ...rest] = paras;
  const extra = rest.map((h, i) => {
    const m = h.match(/^<strong>(.*?)\.?<\/strong>\s*([\s\S]*)$/);
    return m ? { title: m[1].replace(/\.$/, ""), html: m[2] } : { title: i === 0 ? "More" : "Also", html: h };
  });
  return { intro: intro.replace(/(&nbsp;|\s)+$/g, ""), extra };
}

/** Gallery photos that public/images/nussu/<event>.webp (the hero) was made from, matched by image content. */
const HERO_SOURCES = new Set([
  "pMHz9nWjg6Ntqka5OC3qLvkGvs.jpg", // rag-flag
  "MZAMRPXSYtzcG9twaPw6PTvalfw.jpg", // union-camp
  "Z9plf2eNI5KtqXFaSjiJAIRSU.jpg", // freshman-welfare-gift
  "EyED9Aho2BHaF2F7397gVxZ2DFY.jpg", // exam-welfare-pack
  "UoyVp6i5e4s5m3lqANMTSkqBps.jpg", // student-life-fair
  "fpXeVsxL9u7RIOIOpZ0b2OpP3Vg.jpg", // supernova
]);

/** One template for every /work/<slug> event page: photo hero, quick facts, description, photos, run-by cards, more events. */
export function EventPage({ item, schema }: { item: WorkItem; schema: object[] }) {
  const path = `/work/${item.slug}`;
  const info = pageInfo(path);
  const { intro, extra } = sections(item.body);
  const hero = photoForPath(path);
  const others = work.filter((w) => w.slug !== item.slug).slice(0, 4);
  const runBy = item.runBy;
  // The hero is a resized copy of one gallery photo (different file name), so drop that one by content-matched
  // file name. Each event then has one photo left: it goes in the closing band, and the gallery shows only when
  // two or more remain.
  const photos = item.gallery.filter((g) => !HERO_SOURCES.has(g.src.split("/").pop() ?? ""));
  return (
    <GuidePage
      path={path}
      current="/campus-life"
      crumbs={[{ label: "Home", href: "/" }, ...SEO[path].crumbs]}
      schema={schema}
      hero={{
        eyebrow: item.date,
        title: item.title.trim(),
        lead: info?.text,
        image: hero,
        photoTag: { label: item.service, tone: "light", icon: MapPin },
        actions: [
          { label: "All events", href: "/events" },
          { label: "Get involved", href: "/get-involved", variant: "outline" },
        ],
      }}
      facts={[
        { icon: Tag, label: "Type", value: item.industry },
        { icon: Clock, label: "Length", value: item.client },
        { icon: MapPin, label: "Location", value: item.service },
        { icon: CalendarDays, label: "Date", value: item.date },
      ]}
      related={others.map((o) => ({ label: pageInfo(`/work/${o.slug}`)?.label ?? o.title.trim(), href: `/work/${o.slug}`, text: pageInfo(`/work/${o.slug}`)?.text }))}
      relatedTitle="More events"
      cta={{
        title: "Be part of it",
        text: "NUSSU events are run by students, and the committees open their calls every year.",
        primary: { label: "Get involved", href: "/get-involved" },
        secondary: { label: "Campus life", href: "/campus-life" },
        image: photos.length === 1 ? { src: photos[0].src, alt: photos[0].alt } : undefined,
      }}
    >
      <Block id="about" title="About">
        <BodyText>
          <p dangerouslySetInnerHTML={{ __html: intro }} />
        </BodyText>
      </Block>

      {extra.map((e, i) => (
        <Block key={e.title + i} id={`more-${i}`} title={e.title} tone={i % 2 === 0 ? "tint" : "plain"}>
          <BodyText>
            <p dangerouslySetInnerHTML={{ __html: e.html }} />
          </BodyText>
        </Block>
      ))}

      {photos.length >= 2 && (
        <Block id="photos" title="Photos">
          <Gallery items={photos.map((g) => ({ src: g.src, alt: g.alt }))} />
        </Block>
      )}

      <Block id="run-by" title="Run by" intro="The teams and groups behind it.">
        <FeatureGrid
          columns={runBy.length === 4 ? 2 : 3}
          items={runBy.map((r) => ({ icon: UsersRound, title: r.label, text: r.text, href: r.href, more: "Open" }))}
        />
      </Block>
    </GuidePage>
  );
}
