import type { LucideIcon } from "lucide-react";
import { BedDouble, GraduationCap, HeartHandshake, Landmark, MessageCircle, PartyPopper, Shapes, Users, Wallet } from "lucide-react";
import { ADDRESS } from "@/components/shell/data";
import { roleLink } from "@/components/pages/about/data";
import { FRESHMAN_FAQ } from "@/components/freshman/faq-data";

/**
 * Every FAQ on the site, grouped into topics. One source for the /faq hub, the /faq/<topic> pages, their FAQPage
 * JSON-LD, the sitemap and llms.txt. Answers are plain strings with `[label](/path)` links (see pages/about/rich).
 * Each answer comes from the research files (docs/research), the site's own pages or NUS and NUSSU sources named there.
 */
export type FaqQa = { q: string; a: string };
export type FaqTopic = {
  slug: string;
  /** The page H1 and the card title. */
  name: string;
  /** One line on the hub card. */
  blurb: string;
  /** Title label for the page <title> (the site suffix is added). */
  seoLabel: string;
  /** Under 160 characters. */
  description: string;
  icon: LucideIcon;
  items: FaqQa[];
};

const freshman = (i: number): FaqQa => ({ q: FRESHMAN_FAQ[i].q.trim().replace(/^Where can Information/, "Where can information"), a: FRESHMAN_FAQ[i].a });

export const FAQ_TOPICS: FaqTopic[] = [
  {
    slug: "about-nussu",
    name: "About NUSSU",
    blurb: "What the Union is, what it does and where to find it.",
    seoLabel: "About NUSSU FAQ",
    description: "Answers on what the NUS Students' Union (NUSSU) is, what it does, its history since 1949, how it relates to NUS and where it is based in Yusof Ishak House.",
    icon: Landmark,
    items: [
      {
        q: "What is NUSSU?",
        a: "NUSSU is the National University of Singapore Students' Union. It is a student-run institution that represents over 30,000 full-time NUS undergraduates and organises student life on campus. NUSSU describes itself as autonomous from the university administration in operations and budget, and as the bridge between students and the University's senior management.",
      },
      {
        q: "What does NUSSU do?",
        a: "NUSSU describes three parts to its work. Events: flagship initiatives such as RAG & Flag, Union Camp, Student Life Fair and Supernova, plus student workshops and partnerships. Advocacy: policy reform, mental health support, campus upgrades, financial management and welfare, including the Exam Welfare Pack and the Freshman Welfare Gift. Governance: oversight of orientation programmes, sponsorship guidelines, financial accountability and disciplinary proceedings. It also offers funds to students and student groups. See the [About page](/about).",
      },
      {
        q: "What are NUSSU's vision and mission?",
        a: "Vision: to be a representative and inclusive institution advocating NUS students' interests. Mission: to foster receptive and engaging platforms promoting students' interests, bridging perspectives and nurturing global leaders of change.",
      },
      {
        q: "How old is NUSSU?",
        a: "The site says \"Since 1949\", when the University of Malaya Students' Union began, so it counts 77 years in 2026. The union has since been the University of Singapore Students' Union and, today, NUSSU. See the [History](/history).",
      },
      { q: "Where is NUSSU?", a: `${ADDRESS}. See [Yusof Ishak House](/yusof-ishak-house).` },
      {
        q: "What is Yusof Ishak House?",
        a: "The NUS student centre at Kent Ridge, where NUSSU is based on Level 4. It reopened on 15 October 2025 after a three-year rejuvenation. See [YIH reopening](/yih-reopening).",
      },
      {
        q: "What is the NUSSU Student Lounge?",
        a: "The former NUSSU Computer Lab on Level 4 of Yusof Ishak House. It is open to all NUS undergraduates with card access from 9am to 6pm daily.",
      },
      { q: "Can NUSSU talk about politics?", a: "Under NUS Statute 5, only the Students' Political Association may make pronouncements on political matters." },
      {
        q: "Does NUS control NUSSU?",
        a: "NUSSU runs its own activities. Under NUS Regulation 9, its budget is approved each year by the Dean of Students and its funds are held by the University. The Union's constitutions and key rules need the written approval of the NUS Board of Trustees.",
      },
      {
        q: "What has NUSSU changed for students?",
        a: "In 2026 NUSSU told students that campus minimarts had cut prices on essentials after the Union Walkabout, and that University Health Scheme cover for after-hours GP and polyclinic visits had widened during exam periods. Earlier, NUSSU proposed the S/U enhancement that applies from the AY2025/26 intake. See [Student Support](/student-support).",
      },
    ],
  },
  {
    slug: "membership-and-council",
    name: "Membership and Council",
    blurb: "Who is a member, how the Council works and how the Exco is chosen.",
    seoLabel: "Membership and Council FAQ",
    description: "Answers on NUSSU membership, the 14 constituent clubs, the NUSSU Council, the Executive Committee and how students can stand for election.",
    icon: Users,
    items: [
      {
        q: "Am I a NUSSU member?",
        a: "If you are a registered full-time undergraduate at NUS, yes. Membership is compulsory under NUS Regulation 9. Postgraduate students are not members.",
      },
      {
        q: "Which club am I in?",
        a: "You belong to the constituent club for your faculty, for example the Students' Business Club or the Students' Computing Club. NUSSU has 14 constituent clubs. See [Clubs](/clubs).",
      },
      {
        q: "What is a constituent club?",
        a: "A club that serves a specific group of full-time undergraduates and is run by a Management Committee. NUSSU has 14: 10 faculty clubs and 4 non-faculty clubs. See [Clubs](/clubs).",
      },
      {
        q: "Can I stay a member after graduating?",
        a: "The Regulation allows a student who has just graduated to stay a member until the next Council election, at the President's discretion. Postgraduate students are not members.",
      },
      {
        q: "How is NUSSU run?",
        a: "By the NUSSU Council, the Union's top governing authority. It is made up of representatives of the Executive Committee and the 14 constituent clubs (10 faculty clubs and 4 non-faculty clubs), and it works with the associate bodies from the hostels. Each club has a management committee. The club's President and up to three other committee members serve as Council Representatives.",
      },
      {
        q: "Who is on the Executive Committee?",
        a: "The Council elects eight Exco Representatives to the constitutional positions: President, Vice President (Internal), Vice President (External), Student Life Secretary, General Secretary, Communications Secretary, Financial Secretary and Student Welfare Secretary. Names and mailboxes are on the [About page](/about), which lists the Student Life office as Student Life Secretary. See [Committees](/committees).",
      },
      {
        q: "How is the Executive Committee chosen?",
        a: "Within the Union, not by a vote of all students. Constitutional office holders are elected by the Union Council, which is made up of representatives of the constituent clubs. An Exco is made up of the constitutional position holders, the Exco Representatives elected through each faculty and non-faculty club (they represent the undergraduates in their portfolio and link their club to the Exco), co-opted members recruited by application, and the members of NUSSU committees. Elections for student representative roles run from August to September, with nominations through the clubs. Students at large do not vote.",
      },
      {
        q: "What is an Exco Representative?",
        a: "A student chosen through a faculty or non-faculty club. Exco Representatives serve the needs of the undergraduates in their portfolio and act as the link between their club and the NUSSU Exco.",
      },
      { q: "When does a new Executive Committee start?", a: "Terms start on 1 October. The 47th Exco began in October 2025 and the 48th in October 2026." },
      {
        q: "Can students stand for election?",
        a: "Members can stand for the Council or Executive Committee unless they are under academic warning or probation, or have been found guilty of a disciplinary offence.",
      },
    ],
  },
  {
    slug: "freshmen-and-orientation",
    name: "Freshmen and orientation",
    blurb: "Camps, FOP, Open House and getting started at NUS.",
    seoLabel: "Freshman Orientation FAQ",
    description: "Answers for new NUS students on the Freshman Orientation Programme (FOP): when camps run, where to find them, whether they are compulsory and more.",
    icon: GraduationCap,
    items: [
      { q: "What is FOP?", a: "The Freshman Orientation Programme, the camps and events that welcome new NUS students. See the [Freshman guide](/freshman-guide)." },
      { q: "Who runs FOP?", a: "NUSSU leads FOP with support from the NUS Office of Student Affairs." },
      freshman(0),
      freshman(1),
      freshman(2),
      {
        q: "When do faculty camps and Orientation Week run?",
        a: "In 2026, Faculty Club Camps ran from 13 June to 6 July and Orientation Week (Faculty) camps from 16 to 26 July. Hostel Orientation Week camps ran from 28 July to 2 August. See the [Freshman guide](/freshman-guide) and [Freshman](/freshman).",
      },
      {
        q: "Is there orientation for international students?",
        a: "Yes. In 2026 the Week 0 International Student Camps ran from 3 to 7 August, and NUSSU's International Students' Relations team runs the International Students' Buddy Programme. See [ISR](/committees/isr).",
      },
      {
        q: "What is the Open House Student Village?",
        a: "NUSSU's own village at NUS Open House, where returning students meet visitors. In 2026 the campus day was Saturday 7 March at University Town, from 9am to 6pm. See [Open House](/open-house).",
      },
      {
        q: "How do I get the Freshman Welfare Gift?",
        a: "Show your NUS admin card at UTown to claim a free T-shirt. See [Freshman Welfare Gift](/work/freshman-welfare-gift).",
      },
    ],
  },
  {
    slug: "events",
    name: "Events",
    blurb: "RAG & Flag, Student Life Fair, Supernova, Union Camp and more.",
    seoLabel: "NUSSU Events FAQ",
    description: "Answers on NUSSU events: RAG & Flag, the Student Life Fair, Supernova, Union Camp, HallowNUS and SPARKFEST, with dates and where to find updates.",
    icon: PartyPopper,
    items: [
      {
        q: "What are the big NUSSU events?",
        a: "RAG & Flag (since 1958, with more than S$330,000 raised in 2026, which qualified for the SG Gives Matching Grant), Union Camp, Student Life Fair and Supernova. See [Campus Life](/campus-life) and the [freshman guide](/freshman-guide).",
      },
      {
        q: "Where do I find events during the semester?",
        a: "On the NUSSU Instagram accounts (@mynussu, @nusstudentlife, @nussuwelfare), the Telegram channel t.me/nushappenings and the [Resources](/resources) page.",
      },
      {
        q: "What is RAG & Flag?",
        a: "NUSSU's annual charity event, running since 1958. Flag Day collects donations for the Community Chest, then RAG (Receiving and Giving) performances at UTown thank the donors. See [RAG & Flag](/work/rag-flag).",
      },
      {
        q: "How much did RAG & Flag raise in 2026?",
        a: "NUS News reported more than S$330,000 for 16 social service agencies at the 68th RAG & Flag. See [RAG & Flag](/work/rag-flag).",
      },
      { q: "When is RAG Day?", a: "RAG Day 2026 was on 8 August at UTown Green, after Flag Day collections on 25 July and 1 August." },
      {
        q: "What is the Student Life Fair?",
        a: "NUSSU's annual showcase of student groups, with booths from interest groups, societies, arts groups and sports groups. In 2026 it ran on 12 and 13 August at UTown. See [Student Life Fair](/work/student-life-fair).",
      },
      {
        q: "What is Supernova?",
        a: "An outdoor music and dance concert with student performers, organised by NUSSU and the Cultural Activities Club and co-presented by the Office of Student Affairs and University Campus Infrastructure. The 2026 show was on 14 August at UTown Green. See [Supernova](/work/supernova).",
      },
      {
        q: "What is Union Camp?",
        a: "One of the largest inter-faculty camps at NUS, built to help freshmen make friends across faculties. See [Union Camp](/work/union-camp).",
      },
      {
        q: "What is HallowNUS?",
        a: "The first campus-wide Halloween celebration at NUS, held on 30 October 2026 from 5pm to 9pm at Town Plaza, UTown, with food booths, escape rooms and live performances.",
      },
    ],
  },
  {
    slug: "clubs-and-ccas",
    name: "Clubs and CCAs",
    blurb: "How to find, join or start a student group.",
    seoLabel: "NUS Clubs and CCAs FAQ",
    description: "Answers on NUS clubs and CCAs: the 14 NUSSU constituent clubs, how to sign up on NUSync, optional clubs and how to start a society.",
    icon: Shapes,
    items: [
      { q: "What does CCA mean at NUS?", a: "Co-curricular activity: the student groups you join outside class." },
      {
        q: "How many clubs are there?",
        a: "More than 200 student organisations take part in Student Life Fair. NUSSU has 14 constituent clubs.",
      },
      {
        q: "Which are the 14 constituent clubs?",
        a: "Arts & Social Sciences, Business, Computing, Dental, Sports, Law, Medicine & Nursing, Science, College of Design & Engineering, Students' Political Association, Cultural Activities, YST Conservatory, Community Service and NUS College. See [Clubs](/clubs).",
      },
      { q: "Where do I sign up for a club?", a: "On NUSync's [club sign-up page](https://nusync.nus.edu.sg/club_signup)." },
      {
        q: "How are CCAs grouped?",
        a: "The Office of Student Affairs groups CCAs into Sports, Arts, Interest Groups and Societies, and Cultures and Religions.",
      },
      {
        q: "Do I have to join the Sports or Cultural Activities club?",
        a: "No. Membership of the Sports, Cultural Activities, Community Service and Political Association clubs is optional. The Political Association is for Singapore citizens only.",
      },
      {
        q: "Who speaks for my club at NUSSU?",
        a: "The club's President and up to three other management committee members sit on the NUSSU Council. Each club also elects Exco Representatives, who serve the undergraduates in their portfolio and link the club to the Executive Committee.",
      },
      {
        q: "What does the Cultural Activities Club do?",
        a: "It is a non-faculty club under NUSSU that bridges the arts among students. Its flagship events are Supernova and OVERDRIVE. See [Clubs](/clubs).",
      },
      {
        q: "What does the Community Service Club do?",
        a: "It runs community service programmes led by NUS students, grouped as Regular Volunteering Programmes, Special Projects, Exploratory Programmes and LEAP initiatives. See [Clubs](/clubs).",
      },
      { q: "How do I start a club?", a: "A University society needs approval from the NUS President." },
    ],
  },
  {
    slug: "halls-houses-and-colleges",
    name: "Halls, Houses and colleges",
    blurb: "Hostels at NUS, meal plans and how to apply.",
    seoLabel: "NUS Halls and Colleges FAQ",
    description: "Answers on NUS halls, Houses and residential colleges: how many there are, meal plans, room types, how to apply and how they link to NUSSU.",
    icon: BedDouble,
    items: [
      {
        q: "Who are the halls, Houses and colleges in NUSSU?",
        a: "Six halls, four Houses and five residential colleges are associate bodies. See [Halls](/halls), [Houses](/houses) and [Colleges](/colleges).",
      },
      { q: "How many halls does NUS have?", a: "Six halls of residence: Eusoff, Kent Ridge, King Edward VII, Raffles, Sheares and Temasek. See [Halls](/halls)." },
      { q: "How many Houses does NUS have?", a: "Four: Helix, LightHouse, Pioneer and Valour. See [Houses](/houses)." },
      {
        q: "How many residential colleges does NUS have?",
        a: "Five: the College of Alice & Peter Tan, Residential College 4, Tembusu, Ridge View and Acacia. See [Colleges](/colleges).",
      },
      { q: "What is the difference between a hall and a college?", a: "Colleges have a compulsory academic programme. Halls have an optional one." },
      { q: "Is there a meal plan?", a: "OSA lists a compulsory meal plan for halls of residence and for residential colleges, and no meal plan for Houses." },
      {
        q: "What rooms do halls and Houses have?",
        a: "OSA lists single and double rooms in halls, with common toilets and air-con or non air-con options, and single rooms in Houses.",
      },
      {
        q: "Who handles hostel applications?",
        a: "The NUS Office of Student Affairs (OSA), not NUSSU. Residential colleges use the Joint Residential College Admission (JRCA) portal.",
      },
      {
        q: "When do hall and House applications open?",
        a: "For Semester 1 in 2026, Round 1 ran from 8 to 16 June and Round 2 from 17 June to 2 July, through the University Housing Management System. Check OSA for the current dates.",
      },
    ],
  },
  {
    slug: "welfare-and-support",
    name: "Welfare and support",
    blurb: "Welfare packs, health, counselling and who to call.",
    seoLabel: "Student Welfare FAQ",
    description: "Answers on NUS student welfare and support: Exam Welfare Packs, money help, counselling, the NUS Care Unit and the campus emergency number.",
    icon: HeartHandshake,
    items: [
      {
        q: "Who do I talk to about a problem?",
        a: "For welfare and wellbeing, see [Student Support](/student-support). For something that affects many students, write to NUSSU through the Feedback Form link in the site menu or the role mailboxes. See [Feedback](/feedback).",
      },
      { q: "Who runs NUSSU welfare?", a: "The Student Welfare Cell, led by the Student Welfare Secretary. See [Welfare](/welfare)." },
      {
        q: "Who gets the Exam Welfare Pack?",
        a: "Students in the 10 major faculties, through their faculty. NUSSU gives the packs to the faculties, who pass them on. See [Exam Welfare Pack](/work/exam-welfare-pack).",
      },
      {
        q: "What is in an Exam Welfare Pack?",
        a: "In November 2026 the packs held cleansers, a microfibre cloth, a notepad, drinks, snacks and sweets. Each faculty posts its own collection dates and venues.",
      },
      {
        q: "Where do I get financial help?",
        a: "Start with NUS financial aid, then the NUSSU Resilience Fund and your hall's bursaries. See [Student Support](/student-support).",
      },
      {
        q: "Who do I speak to about stress?",
        a: "University Counselling Services. They welcome students with personal goals or concerns, not only crises. See [Student Support](/student-support).",
      },
      {
        q: "Where can I get support after sexual misconduct?",
        a: "The NUS Care Unit supports students who experience sexual misconduct of any kind. See [Student Support](/student-support).",
      },
      { q: "What number do I call in an emergency?", a: "Call +65 6874 1616 for immediate danger on NUS." },
      {
        q: "What are NUSSU's wellness workshops?",
        a: "Workshops run by NUSSU Welfare Projects, alongside the Exam Welfare Packs. In 2025 they included phone case decoden and bear paint pouring. See [Welfare](/welfare).",
      },
    ],
  },
  {
    slug: "funding-and-grants",
    name: "Funding and grants",
    blurb: "Funds, licences and support for students and student groups.",
    seoLabel: "NUSSU Funding FAQ",
    description: "Answers on NUSSU funds: the Students' Resilience Fund, Council Funding, Space Credits, the Students' Fund and Zoom, Adobe and Canva licences.",
    icon: Wallet,
    items: [
      {
        q: "What funds does NUSSU offer?",
        a: "In 2026: the Students' Resilience Fund (up to $400 for online course certifications), Council Funding (up to $1,500 for student-led initiatives) and the Space Credits Fund (venue booking support for registered student groups). NUSSU also offers Zoom Premium and Adobe Creative Cloud licences. See [Student Support](/student-support) and [Funding](/funding).",
      },
      {
        q: "When can I apply?",
        a: "In 2026, Council Funding and Space Credits were open until 31 August, and the Resilience Fund opened on 2 February. NUSSU has confirmed that the funds run again in AY2026/27 at the same times of year, and confirms each window every term. See [Funding](/funding) for amounts.",
      },
      {
        q: "Who can apply?",
        a: "Registered student groups and student leaders, under the terms of each scheme. Read the terms on the [Resources](/resources) page before you apply.",
      },
      { q: "How much is Council Funding?", a: "Up to $1,500 per student-led initiative that benefits the NUS community. See [Funding](/funding)." },
      {
        q: "What does the Resilience Fund pay for?",
        a: "It reimburses up to $400 for certifications from online courses. The 2026 round covered courses taken between 1 January and 31 August 2026.",
      },
      {
        q: "What are Space Credits?",
        a: "The Space Credits Fund, run with the Office of the Provost, eases venue booking costs in school compounds for approved activities of registered student groups.",
      },
      {
        q: "What is the Students' Fund?",
        a: "It gives awards of $300 to $1,000 to students. Applications for AY2025/26 ran from 26 March to 26 April 2026, and awards were tiered by academic record, extracurricular contribution and need.",
      },
      {
        q: "Can I get Adobe Creative Cloud through NUSSU?",
        a: "Student leaders of registered groups can apply for a semester-long licence. All other undergraduates can apply for a maximum of two months.",
      },
      {
        q: "Can I get Zoom Premium through NUSSU?",
        a: "Yes. The NUSSU Licensed Zoom Accounts for NUS Student Leaders Scheme gives Zoom Premium to key appointment holders of student groups. See [Funding](/funding).",
      },
    ],
  },
  {
    slug: "get-involved-and-contact",
    name: "Get involved and contact",
    blurb: "Join the team, start a project or write to NUSSU.",
    seoLabel: "Get Involved and Contact FAQ",
    description: "Answers on joining NUSSU's teams, recruitment, becoming an Exco Representative, paid roles, giving feedback and contacting the Executive Committee.",
    icon: MessageCircle,
    items: [
      {
        q: "How can I join NUSSU's team?",
        a: "The Student Life Cell recruits for Union Camp and Supernova, and the committees announce their calls on Instagram. See [Get involved](/get-involved) and [Committees](/committees).",
      },
      {
        q: "Where do I hear about recruitment?",
        a: "Each committee announces its calls on Instagram: @nussuwelfare, @nusstudentlife, @nussubizcom, @nussuisr and @nussutheridge. NUSSU's main accounts are @mynussu on Instagram and t.me/nushappenings on Telegram. See [Committees](/committees).",
      },
      {
        q: "How do I become an Exco Representative?",
        a: "Through your faculty club or non-faculty club. Each club runs nominations and elections for its management committee and its NUSSU Exco Rep, usually in August and September. Watch your club's channels, and see [Committees](/committees).",
      },
      {
        q: "What teams does NUSSU have?",
        a: "The 47th Executive Committee named seven cells: Internal, External, Student Life, Student Welfare, Secretariat, Financial and Comms. Committees such as BizCom, The Ridge and the Videography & Photography Committee sit under them. See [Committees](/committees).",
      },
      { q: "Is there a paid role?", a: "Yes. The NUSSU Tourist Taskforce hires Student Associates, a paid role. See the [Campus guide](/campus-guide)." },
      { q: "How do I start my own project?", a: "Student groups can apply for Council Funding and Space Credits. See [Funding](/funding)." },
      {
        q: "Who handles sponsors?",
        a: `The NUSSU Business Committee, BizCom, under the External Cell. The ${roleLink("Vice-President (External)")} leads the External Cell. See [BizCom](/committees/bizcom).`,
      },
      {
        q: "Where is the feedback form?",
        a: "Use the Feedback Form link in the site menu. It is a Microsoft Forms page, so what you type goes to NUSSU through Microsoft and not through this site. See [Feedback](/feedback).",
      },
      {
        q: "How do I contact NUSSU?",
        a: `${["President", "Vice-President (Internal)", "Vice-President (External)", "Student Welfare Secretary", "Student Life Secretary"]
          .map(roleLink)
          .join(". ")}. Other mailboxes are on the [About page](/about) and change each year with the new Executive Committee.`,
      },
    ],
  },
];

export const faqTopic = (slug: string) => FAQ_TOPICS.find((t) => t.slug === slug);
export const faqCount = () => FAQ_TOPICS.reduce((n, t) => n + t.items.length, 0);
