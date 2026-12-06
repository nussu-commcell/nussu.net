import { FAQ_TOPICS } from "@/content/faq";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const pages: [string, string, string][] = [
  ["Home", "/", "What NUSSU is and its key events."],
  ["About", "/about", "Vision, mission, the 47th Executive Committee, constituent clubs, associate halls and colleges."],
  ["Campus Life", "/campus-life", "Events and student groups run by NUSSU."],
  ["Resources", "/resources", "Guides for new NUS students and weekly event updates."],
  ["Freshman", "/freshman", "Freshman orientation 2026: camps, FOP, RAG & Flag, Student Life Fair, Open House Student Village."],
  ["FOP", "/fop", "The Freshman Orientation Programme: 2026 camp dates, signature events and sign-up links."],
  ["YIH Reopening", "/yih-reopening", "Yusof Ishak House reopening on 15 October 2025."],
  ["Campus Tour", "/campus-tour", "Book a student-led NUS campus tour, blackout dates and visitor rules."],
];
const events: [string, string, string][] = [
  ["RAG & Flag", "/work/rag-flag", "Annual charity event: Flag Day fundraising and RAG Day performances."],
  ["Union Camp", "/work/union-camp", "One of the largest inter-faculty camps at NUS."],
  ["Freshman Welfare Gift", "/work/freshman-welfare-gift", "Free T-shirt for incoming freshmen."],
  ["Exam Welfare Pack", "/work/exam-welfare-pack", "Welfare packs for students during exams."],
  ["Student Life Fair", "/work/student-life-fair", "Booths from interest groups, societies, arts and sports groups."],
  ["Supernova", "/work/supernova", "Annual outdoor music and dance festival."],
];
const guides: [string, string, string][] = [
  ["Yusof Ishak House", "/yusof-ishak-house", "Student guide to YIH, where NUSSU is based."],
  ["NUS Halls", "/halls", "The six halls of residence that are NUSSU associate bodies."],
  ["NUS Houses", "/houses", "Helix, LightHouse, Pioneer and Valour, the four NUS Houses."],
  ["NUS Colleges", "/colleges", "The five residential colleges, including Acacia."],
  ["Committees", "/committees", "NUSSU committees and units: Student Welfare, Student Life, BizCom, The Ridge, ISR, commIT and more."],
  ["Clubs", "/clubs", "CCAs, constituent clubs and how to join."],
  ["Open House", "/open-house", "NUS Open House and the NUSSU Student Village."],
  ["Freshman Guide", "/freshman-guide", "Orientation timeline for new students."],
  ["Student Support", "/student-support", "Where NUS students get help with money, health and safety."],
  ["Welfare", "/welfare", "NUSSU welfare programmes."],
  ["Academic Calendar", "/academic-calendar", "Plain-language guide that links to the NUS Registrar."],
  ["Campus Guide", "/campus-guide", "Getting around the NUS campus."],
  ["Events", "/events", "NUSSU events hub."],
  ["History", "/history", "NUSSU history since 1949."],
  ["FAQ", "/faq", "Answers about NUSSU, the Council, funds and events."],
  ["Get Involved", "/get-involved", "Volunteer and join committees."],
];
const faq: [string, string, string][] = FAQ_TOPICS.map((t) => [`FAQ: ${t.name}`, `/faq/${t.slug}`, t.blurb]);
const line = ([t, p, d]: [string, string, string]) => `- [${t}](${SITE_URL}${p === "/" ? "" : p}): ${d}`;

export function GET() {
  const body = `# NUS Students' Union (NUSSU)

> The National University of Singapore Students' Union (NUSSU) is a student-run organisation that operates autonomously from the university administration in terms of operations and budget. It runs events such as RAG & Flag, Union Camp, Supernova and the Student Life Fair, and welfare programmes for NUS students. Office: Yusof Ishak House, Level 4, 31 Lower Kent Ridge Road, Singapore 119077.

This site, ${SITE_URL}, is the union's official website. Facts on it describe the 47th NUSSU Executive Committee (AY2025/26).

## Main pages

${pages.map(line).join("\n")}

## Events

${events.map(line).join("\n")}

## Guides

${guides.map(line).join("\n")}

## FAQ topics

${faq.map(line).join("\n")}

## Contact

- Instagram: https://www.instagram.com/mynussu/
- Telegram events channel: https://t.me/nushappenings
- TikTok: https://www.tiktok.com/@my.nussu
- LinkedIn: https://sg.linkedin.com/company/nussu
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
