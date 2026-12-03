import Link from "next/link";
import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
  Button,
  CtaBand,
  FaqList,
  JsonLd,
  PageIntro,
  Prose,
  RelatedLinks,
  Section,
  breadcrumbSchema,
  faqSchema,
  type FaqEntry,
} from "@/components/ds";
import { pageMeta } from "@/components/pages/freshman/meta";

export const metadata: Metadata = pageMeta({
  label: "Freshman Guide",
  description: "The NUS orientation timeline for freshmen: camps, FOP, RAG & Flag, Student Life Fair and Supernova, with 2026 dates and links.",
  path: "/freshman-guide",
  eyebrow: "Freshman",
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Freshman", href: "/freshman" }, { label: "Freshman guide" }];
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const FOP = "https://osa.nus.edu.sg/freshman-orientation-programme/";

const faq: FaqEntry[] = [
  { q: "What is FOP?", a: "The Freshman Orientation Programme, the camps and events that welcome new NUS students." },
  { q: "Who runs it?", a: "NUSSU leads FOP with support from the NUS Office of Student Affairs." },
  { q: "When are NUS FOPs held?", a: "Mostly June to August. The 2026 windows are in the camps table on this page." },
  { q: "Where do I find information on specific camps?", a: "On the NUS FOP page and on your faculty or hall's Instagram." },
];

export default function FreshmanGuidePage() {
  return (
    <Page laptop current="/freshman">
      <JsonLd data={[breadcrumbSchema(crumbs, "/freshman-guide"), faqSchema(faq)]} />

      <PageIntro
        eyebrow="Freshman"
        title="Freshman Guide"
        lead="Orientation at NUS is a run of camps, a charity day, a fair and a concert from June to August. Here it is in order."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
        actions={
          <>
            <Button href="#timeline" arrow>
              See the timeline
            </Button>
            <Button href="/freshman" variant="outline">
              Freshman page
            </Button>
          </>
        }
      />

      <Section name="FOP" width="narrow">
        <Prose>
          <p>
            NUSSU, the NUS Students&apos; Union, leads the Freshman Orientation Programme (FOP) with the Office of Student Affairs. It is one of the longest-running
            traditions at NUS and welcomes each new cohort through service, creativity and community. Camps run by faculties and hostels are the core of it, where
            you meet the people you will study and live with. On top sit three signature events run by NUSSU: RAG &amp; Flag, Student Life Fair and Supernova.
          </p>
          <p>
            The programme listed 88 events in 2026, from hostel camps to faculty camps to international student events. Filter the list on the{" "}
            <a href={FOP} {...ext}>
              NUS FOP page
            </a>{" "}
            by your faculty or hostel. The dates below are the 2026 programme (Class of 2030). Dates move a little every year, so confirm them there.
          </p>
        </Prose>
      </Section>

      <Section name="Camps" width="narrow">
        <Prose>
          <p>Camps are where most friendships start. In the 2026 programme the windows were:</p>
          <table>
            <thead>
              <tr>
                <th>Camps</th>
                <th>Dates (2026)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Hostels&apos; Engagement Camps</td>
                <td>2 to 12 June</td>
              </tr>
              <tr>
                <td>Faculty Club Camps and Societies and Interest Group Camps (academic)</td>
                <td>13 June to 6 July</td>
              </tr>
              <tr>
                <td>Non-Faculty Club Camps and Societies and Interest Group Camps (non-academic)</td>
                <td>8 to 15 July</td>
              </tr>
              <tr>
                <td>Orientation Week (Faculty) Camps</td>
                <td>16 to 26 July</td>
              </tr>
              <tr>
                <td>Orientation Week (Hostels) Camps</td>
                <td>28 July to 2 August</td>
              </tr>
              <tr>
                <td>Week 0: International Student Camps</td>
                <td>3 to 7 August</td>
              </tr>
            </tbody>
          </table>
          <p>
            Examples from the 2026 list: the School of Computing Freshmen Finale Camp (4 to 6 August), the Science Faculty Induction (SCI-FI) Camp (3 to 6 August),
            the <Link href="/halls/temasek">Temasek Hall</Link> Orientation Camp (2 to 5 August), the <Link href="/houses/lighthouse">LightHouse</Link> Freshmen Orientation Camp (31 July to 2 August) and{" "}
            <Link href="/colleges/tembusu">Tembusu</Link> Welcome Week (30 July to 2 August).
          </p>
          <p>
            Union Camp, run by NUSSU, is one of the largest inter-faculty camps at NUS and builds friendships between students from different faculties. The 2025
            camp ran for three days, from 11 to 13 July, and the 2026 camp kept the same dates. See <Link href="/work/union-camp">Union Camp</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Orientation weeks" width="narrow">
        <Prose>
          <p>NUSSU&apos;s FOP channel listed these Orientation Week dates for 2026.</p>
          <ul>
            <li>
              <strong>Faculties.</strong> Arts, Business and the College of Design and Engineering Club, 20 to 23 July. Computing and Science, 21 to 24 July.
              NUS College Onboarding and Welcome (NOW!), 27 to 31 July.
            </li>
            <li>
              <strong>Hostels.</strong> King Edward VII, 28 to 30 July. Acacia, 28 to 31 July. Ridge View, 29 to 31 July. Helix and Tembusu, 30 July to 2 August.
              Temasek Hall, 2 to 5 August.
            </li>
          </ul>
          <p>Society and interest group camps, such as the Economics Camp (29 June to 1 July) and the music groups&apos; programmes (18 to 19 July), have their own sign-ups.</p>
        </Prose>
      </Section>

      <Section name="First steps" width="narrow">
        <Prose>
          <p>NUSSU&apos;s checklist for incoming freshmen in 2026, in order.</p>
          <ol>
            <li>Start with the NUS Year One website and the First Year Guide.</li>
            <li>Register as a student, which puts you in one of 16 colleges, faculties and schools, and complete the medical check-up registration.</li>
            <li>Find your faculty and societies, join your cohort chats and sign up for camps.</li>
            <li>Join RAG &amp; Flag through a faculty or hostel.</li>
            <li>Apply for on-campus accommodation, choosing among four housing models. The 2026 Round 1 window was 8 to 16 June and Round 2 was 17 June to 2 July.</li>
            <li>Check the financial support schemes on the NUSSU Resources page.</li>
            <li>Finish the compulsory T.H.E. courses: THE1001 A Culture of Respect and Consent, THE1002 Student Essentials and THE1008 Applied Generative AI.</li>
            <li>Come to Student Life Fair and Supernova in your first weeks, and message @mynussu on Instagram if you are stuck.</li>
          </ol>
        </Prose>
      </Section>

      <Section id="timeline" name="Timeline" width="narrow">
        <Prose>
          <ol>
            <li>
              <strong>June.</strong> Register for your hostel camp or faculty camp and join the official Telegram channels (below).
            </li>
            <li>
              <strong>July.</strong> Faculty and society camps, and Union Camp.
            </li>
            <li>
              <strong>Late July.</strong> Orientation Week camps for faculties, then hostels.
            </li>
            <li>
              <strong>Early August.</strong> Week 0 camps for international students, and Flag Day.
            </li>
            <li>
              <strong>8 August.</strong> RAG Day.
            </li>
            <li>
              <strong>12 to 13 August.</strong> Student Life Fair.
            </li>
            <li>
              <strong>14 August.</strong> Supernova.
            </li>
          </ol>
          <p>
            Later, the <Link href="/work/freshman-welfare-gift">Freshman Welfare Gift</Link> gives every freshman a free T-shirt when they show their NUS admin card.
          </p>
        </Prose>
      </Section>

      <Section name="RAG & Flag" width="narrow">
        <Prose>
          <p>NUSSU RAG &amp; Flag is the charity event that has defined NUS orientation since 1958. It has two parts.</p>
          <ul>
            <li>
              <strong>Flag Day.</strong> Students collect donations from the public for the Community Chest, the fundraising and engagement arm of the National
              Council of Social Service. In 2026, faculties flagged on 25 July and hostels on 1 August, at about 120 locations.
            </li>
            <li>
              <strong>RAG Day.</strong> Halls and faculty clubs show floats and performances to thank donors. In 2026 it was on 8 August at UTown Town Green.
            </li>
          </ul>
          <p>
            You will usually take part through your faculty or hostel. Read more on the <Link href="/work/rag-flag">RAG &amp; Flag page</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Student Life Fair" width="narrow">
        <Prose>
          <p>
            Student Life Fair is where more than 200 student organisations set up booths: performing arts, culture, sports, service and interest groups. In 2026 it
            ran on 12 and 13 August at UTown. See <Link href="/work/student-life-fair">Student Life Fair</Link>, and plan your visit with the <Link href="/clubs">clubs guide</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Supernova" width="narrow">
        <Prose>
          <p>
            Supernova: Rising Star is an outdoor live music and dance concert of student performers. It is presented by the Office of Student Affairs and University
            Campus Infrastructure, and organised by NUSSU and the Cultural Activities Club. In 2026 it was on 14 August at UTown Green. See{" "}
            <Link href="/work/supernova">Supernova</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Halls" width="narrow">
        <Prose>
          <p>
            Many freshmen apply for a hall or college. If you want to live on campus, read the <Link href="/halls">halls guide</Link> and the{" "}
            <Link href="/colleges">colleges guide</Link>. You can also visit residential life booths at <Link href="/open-house">Open House</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="International" width="narrow">
        <Prose>
          <p>
            International students have their own programme in Week 0 and a series of orientation sessions through August. In 2026 OSA listed &ldquo;Think Global,
            Connect Local&rdquo; (2 to 23 August) and a friendship-making and trail experience (1 to 22 August). Register on the{" "}
            <a href={FOP} {...ext}>
              NUS FOP page
            </a>
            .
          </p>
        </Prose>
      </Section>

      <Section name="Stay in touch" width="narrow">
        <Prose>
          <ul>
            <li>
              <a href={FOP} {...ext}>
                NUS FOP hub
              </a>{" "}
              for events, the orientation journey and the FAQ
            </li>
            <li>
              <a href="https://t.me/nussufop" {...ext}>
                NUSSU FOP Telegram channel
              </a>
            </li>
            <li>
              <a href="https://t.me/nushappenings" {...ext}>
                NUS events Telegram channel
              </a>
            </li>
            <li>Instagram: @mynussu and @nusstudentlife</li>
          </ul>
        </Prose>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} openFirst />
      </Section>

      <RelatedLinks
        links={[
          { label: "Freshman", href: "/freshman", text: "NUSSU's page for new students" },
          { label: "Halls", href: "/halls", text: "The six halls of residence" },
          { label: "Houses", href: "/houses", text: "Helix, LightHouse, Pioneer and Valour" },
          { label: "Residential colleges", href: "/colleges", text: "CAPT, RC4, Tembusu, Ridge View and Acacia" },
          { label: "Open House", href: "/open-house", text: "Visit campus before you decide" },
          { label: "Freshman Orientation Programme", href: "/fop", text: "FOP at NUSSU" },
          { label: "Student support", href: "/student-support", text: "Who to turn to when you need help" },
        ]}
      />

      <CtaBand
        eyebrow="Next step"
        title="Find your camp"
        text="Filter the full 2026 event list by your faculty or hostel."
        primary={{ label: "NUS FOP page", href: FOP }}
        secondary={{ label: "NUS halls", href: "/halls" }}
      />
    </Page>
  );
}
