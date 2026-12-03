// Framer CMS collection "Work" (6 items), copied verbatim from each item's SSR HTML.
// Order is the collection order Framer uses for the "related projects" block.
export type WorkImage = { src: string; width: number; height: number; alt: string };
/** Who runs or takes part in an event: a link to the committee, club, hub or guide page (content plan, section 12, rule 5). */
export type RunBy = { label: string; href: string; text: string };
export type WorkItem = {
  slug: string;
  title: string;
  /** Plain-text summary (first paragraph), used for meta description. */
  description: string;
  /** Rich text: one HTML string per paragraph (inline markup only). */
  body: string[];
  /** Info Holder: Type / Length / Location / Date. */
  industry: string;
  client: string;
  service: string;
  date: string;
  cover: WorkImage;
  gallery: WorkImage[];
  /** "Run by" block shown after the page content. */
  runBy: RunBy[];
};

const img = (file: string, width: number, height: number, alt: string): WorkImage => ({ src: `/framer/${file}`, width, height, alt });

export const work: WorkItem[] = [
  {
    slug: "rag-flag",
    title: "Blueprints of the Union: The People, The Moments, Our Legacy",
    description: "NUSSU RAG & Flag is one of NUS’ biggest and most vibrant student projects. An annual flagship event, NUSSU RAG & Flag encourages the NUS community to contribute towards a charity-based endeavour, raising awareness and funds for the needy and less privileged. RAG & Flag consists of two components: Flag fundraising and Receiving-And-Giving (RAG) Day. Flag Day is one of the largest university fundraisers in Singapore, consisting of a wide array of fundraisers conducted by participating bodies from faculties, halls, residences and societies of NUS. On top of that, approximately 2,000 flaggers will also be flagging at 100 locations across the nation with the aim to raise $300,000 for 21 beneficiaries from Community Chest. Aside from raising funds, students also engage with the beneficiaries and conduct activities to better understand their needs. Serving as the culmination of the entire RAG & Flag event, over 2,000 students from all faculties and NUS halls and residences put up performances on RAG Day to express their gratitude towards those who donated, as well as to celebrate the spirit of giving. This year, RAG Day will be held at NUS UTown Green on 8th August 2025.",
    body: ["NUSSU RAG &amp; Flag is one of NUS’ biggest and most vibrant student projects. An annual flagship event, NUSSU RAG &amp; Flag encourages the NUS community to contribute towards a charity-based endeavour, raising awareness and funds for the needy and less privileged. RAG &amp; Flag consists of two components: Flag fundraising and Receiving-And-Giving (RAG) Day. Flag Day is one of the largest university fundraisers in Singapore, consisting of a wide array of fundraisers conducted by participating bodies from faculties, halls, residences and societies of NUS. On top of that, approximately 2,000 flaggers will also be flagging at 100 locations across the nation with the aim to raise $300,000 for 21 beneficiaries from Community Chest. Aside from raising funds, students also engage with the beneficiaries and conduct activities to better understand their needs. Serving as the culmination of the entire RAG &amp; Flag event, over 2,000 students from all faculties and NUS halls and residences put up performances on RAG Day to express their gratitude towards those who donated, as well as to celebrate the spirit of giving. This year, RAG Day will be held at NUS UTown Green on 8th August 2025.&nbsp;", "<br><br>", "<strong>2026.</strong> The 68th NUSSU RAG &amp; Flag raised more than S$330,000 for 16 social service agencies, which run over 300 programmes and reach more than 94,000 service users a year. Close to 2,400 flaggers and more than 2,000 performers took part. Flag Day ran on 25 July and 1 August, and RAG Day on 8 August 2026, under the theme &ldquo;Ripples Across Time&rdquo;. Over 17 years, RAG &amp; Flag has raised over S$5.2 million (<a href=\"https://news.nus.edu.sg/nus-students-raise-over-s330000-to-uplift-communities-through-the-68th-rag--flag-day/\" target=\"_blank\" rel=\"noopener\">NUS News</a>).", "<br><br>", "<strong>Earlier years.</strong> 2025: close to S$260,000 for 16 social service agencies, with more than 1,500 flaggers and 2,000 performers, bringing the total to nearly S$4.9 million over 16 years (<a href=\"https://news.nus.edu.sg/nus-students-raise-close-to-s260000-for-charities-through-nussu-rag--flag-2025/\" target=\"_blank\" rel=\"noopener\">NUS News</a>). 2024: more than S$212,000 for 15 social service agencies, with about 1,300 flaggers and 1,400 performers, and close to S$4.6 million over 15 years (<a href=\"https://news.nus.edu.sg/nus-students-raise-more-than-s212000-for-charities-through-nussu-rag--flag-2024/\" target=\"_blank\" rel=\"noopener\">NUS News</a>). 2022: close to S$230,000 for 21 Community Chest beneficiaries, when RAG &amp; Flag returned in person after a three-year hiatus (<a href=\"https://news.nus.edu.sg/colour-and-carnival-energy-nussu-rag--flag-day-returns-in-person-after-a-three-year-hiatus/\" target=\"_blank\" rel=\"noopener\">NUS News</a>).", "<br><br>"],
    industry: "Freshmen",
    client: "1 Day",
    service: "NUS UTown Green",
    date: "8 August 2025",
    runBy: [
      { label: "NUSSU Student Life", href: "/committees/student-life", text: "The committee behind RAG & Flag" },
      { label: "Halls", href: "/halls", text: "Hall teams run Flag Day fundraisers" },
      { label: "Colleges", href: "/colleges", text: "Residential colleges take part too" },
      { label: "Students' Community Service Club", href: "/clubs/community-service", text: "The club for giving back" },
      { label: "Clubs", href: "/clubs", text: "Faculty clubs and open clubs join in" },
    ],
    cover: img("pMHz9nWjg6Ntqka5OC3qLvkGvs.jpg", 2048, 1365, "NUSSU RAG & Flag"),
    gallery: [
      img("pMHz9nWjg6Ntqka5OC3qLvkGvs.jpg", 2048, 1365, "NUSSU RAG & Flag"),
      img("iQWkah0tFMMBj2m0x7vlpyKmWzM.jpg", 1920, 1080, "NUSSU RAG & Flag photo 2"),
    ],
  },
  {
    slug: "union-camp",
    title: "Union Camp",
    description: "Union Camp is the one of the largest Inter-Faculty Camp in NUS, organised by NUSSU. We aim to build strong friendships between students of different faculties and ease the freshmen’s integration into university life, while building a keen sense of pride and belonging to the university and an atmosphere of inclusivity and liveliness. Union Camp 2025 spans across 3 days from 11 to 13 July 2025. Union Camp 2026 kept the same dates, 11 to 13 July 2026.",
    body: ["Union Camp is the one of the largest Inter-Faculty Camp in NUS, organised by NUSSU. We aim to build strong friendships between students of different faculties and ease the freshmen’s integration into university life, while building a keen sense of pride and belonging to the university and an atmosphere of inclusivity and liveliness. Union Camp 2025 spans across 3 days from 11 to 13 July 2025. Union Camp 2026 kept the same dates, 11 to 13 July 2026.", "<br><br>"],
    industry: "Freshmen",
    client: "3 Days",
    service: "Across NUS Campus",
    date: "11 - 13 July 2025 and 2026",
    runBy: [
      { label: "NUSSU Student Life", href: "/committees/student-life", text: "The committee behind Union Camp" },
      { label: "College of Design and Engineering Club", href: "/clubs/design-and-engineering", text: "A club that joins the camp" },
      { label: "NUS College Club", href: "/clubs/nus-college", text: "A club that joins the camp" },
      { label: "Freshman guide", href: "/freshman-guide", text: "What to expect in your first weeks" },
    ],
    cover: img("MZAMRPXSYtzcG9twaPw6PTvalfw.jpg", 2048, 1365, "NUSSU Union Camp"),
    gallery: [
      img("MZAMRPXSYtzcG9twaPw6PTvalfw.jpg", 2048, 1365, "NUSSU Union Camp"),
      img("THQucRpAxjvUjy5pvI6PYUjduJw.jpg", 1600, 1068, "NUSSU Union Camp photo 2"),
    ],
  },
  {
    slug: "freshman-welfare-gift",
    title: "Freshman Welfare Gift ",
    description: "Freshman Welfare Gift is an annual event that provides incoming freshman a free T-shirt, as a sense of identity to NUS. Freshmen are entitled to claim their shirt by simply showing their NUS Admin Card! It is a common sight to see students wearing the same freshman shirt on the streets of NUS given the sheer number of freshman being onboarded every year! We look forward to seeing you in this event!",
    body: ["Freshman Welfare Gift is an annual event that provides incoming freshman a free T-shirt, as a sense of identity to NUS. Freshmen are entitled to claim their shirt by simply showing their NUS Admin Card! It is a common sight to see students wearing the same freshman shirt on the streets of NUS given the sheer number of freshman being onboarded every year! We look forward to seeing you in this event!", "<br><br>"],
    industry: "Welfare",
    client: "3 Days",
    service: "NUS UTown",
    date: "Semester 1 Week 3/4",
    runBy: [
      { label: "NUSSU Student Welfare", href: "/committees/student-welfare", text: "The committee behind the gift" },
      { label: "Welfare", href: "/welfare", text: "Packs, gifts and workshops" },
      { label: "Freshman guide", href: "/freshman-guide", text: "What to expect in your first weeks" },
    ],
    cover: img("Z9plf2eNI5KtqXFaSjiJAIRSU.jpg", 1067, 800, "NUSSU Freshman Welfare Gift"),
    gallery: [
      img("Z9plf2eNI5KtqXFaSjiJAIRSU.jpg", 1067, 800, "NUSSU Freshman Welfare Gift"),
      img("wQGaMvuMtrG6KKmgpC8oNAWHKE.jpg", 512, 341, "NUSSU Freshman Welfare Gift photo 2"),
    ],
  },
  {
    slug: "exam-welfare-pack",
    title: "Exam Welfare Pack",
    description: "The Exam Welfare Pack (EWP) is an initiative by NUSSU. This welfare pack serves as a form of motivation for students to put forth their best efforts during this tough and arduous exam period. The welfare pack will be distributed to the 10 major faculties within NUS for further distribution internally to the students. This year's EWP is inclusive of goods and items that are both essential and practical such as food, cosmetics and e-vouchers! The food comprises popular snacks and tidbits that are staples for any university student while the cosmetics includes products such as acne creams and skin care to help students cope through this stressful period. All in all, this initiative would serve as a great morale booster for the students in order to strive and achieve greater success in their academic endeavours, so as to end off this Academic Year on a high note.",
    body: ["The Exam Welfare Pack (EWP) is an initiative by NUSSU. This welfare pack serves as a form of motivation for students to put forth their best efforts during this tough and arduous exam period. The welfare pack will be distributed to the 10 major faculties within NUS for further distribution internally to the students. This year's EWP is inclusive of goods and items that are both essential and practical such as food, cosmetics and e-vouchers! The food comprises popular snacks and tidbits that are staples for any university student while the cosmetics includes products such as acne creams and skin care to help students cope through this stressful period. All in all, this initiative would serve as a great morale booster for the students in order to strive and achieve greater success in their academic endeavours, so as to end off this Academic Year on a high note.", "<br><br>"],
    industry: "Welfare",
    client: "1 Week",
    service: "Across NUS Campus",
    date: "Semester 1 Week 3/4",
    runBy: [
      { label: "NUSSU Student Welfare", href: "/committees/student-welfare", text: "The committee behind the packs" },
      { label: "Medicine and Nursing Club", href: "/clubs/medicine-and-nursing", text: "Hands out packs to its students" },
      { label: "Welfare", href: "/welfare", text: "Packs, gifts and workshops" },
    ],
    cover: img("EyED9Aho2BHaF2F7397gVxZ2DFY.jpg", 512, 384, "NUSSU Exam Welfare Pack"),
    gallery: [
      img("EyED9Aho2BHaF2F7397gVxZ2DFY.jpg", 512, 384, "NUSSU Exam Welfare Pack"),
      img("R563rDKK11kcsaA6HracHjiOZPQ.jpg", 512, 227, "NUSSU Exam Welfare Pack photo 2"),
    ],
  },
  {
    slug: "student-life-fair",
    title: "Student Life Fair",
    description: "NUSSU’s Student Life Fair (SLF) is a highly anticipated annual event and was held on campus from 13th to 15th August 2025. This event is where student organisations come together to put up booths to showcase their talents and recruit new members. Students will have the opportunity to visit a range of booths, consisting of Interest Groups, Societies, Arts Group and Sports Groups. SLF showcases the diverse non-academic opportunities the student community of NUS offers to its members, drawing crowds of over 10,000 people across the spread of the event annually.",
    body: ["NUSSU’s Student Life Fair (SLF) is a highly anticipated annual event and was held on campus from 13th to 15th August 2025. This event is where student organisations come together to put up booths to showcase their talents and recruit new members.&nbsp; Students will have the opportunity to visit a range of booths, consisting of Interest Groups, Societies, Arts Group and Sports Groups. SLF showcases the diverse non-academic opportunities the student community of NUS offers to its members, drawing crowds of over 10,000 people across the spread of the event annually.&nbsp;"],
    industry: "Student Life",
    client: "3 Days",
    service: "UTown",
    date: "13 - 15 August 2025",
    runBy: [
      { label: "NUSSU Student Life", href: "/committees/student-life", text: "The committee behind the fair" },
      { label: "Clubs", href: "/clubs", text: "Constituent clubs at the fair" },
      { label: "Get involved", href: "/get-involved", text: "Find a way to join in" },
    ],
    cover: img("G0k3fT6rtPqZruG1qiSPW2dxODk.png", 1312, 875, "NUSSU Student Life Fair"),
    gallery: [
      img("G0k3fT6rtPqZruG1qiSPW2dxODk.png", 1312, 875, "NUSSU Student Life Fair"),
      img("UoyVp6i5e4s5m3lqANMTSkqBps.jpg", 1200, 785, "NUSSU Student Life Fair photo 2"),
    ],
  },
  {
    slug: "supernova",
    title: "SUPERNOVA ",
    description: "SUPERNOVA: Rising Star is co-presented by the Office of Student Affairs and University Campus Infrastructure and organised by NUS Students’ Union and Cultural Activities Club. SUPERNOVA is an annual electrifying music and dance festival-like outdoor event which consists of concerts and performances put on by a variety of groups. Supernova gives student performers the chance to show off their talents from live music showcasing a variety of genres, including hip-hop, rock, and pop, to dance performances. Supernova serves as a platform for students to come together and better appreciate the cultural scene and celebrate the talents of students in NUS.",
    body: ["SUPERNOVA: Rising Star is co-presented by the Office of Student Affairs and University Campus Infrastructure and organised by NUS Students’ Union and Cultural Activities Club. SUPERNOVA is an annual electrifying music and dance festival-like outdoor event which consists of concerts and performances put on by a variety of groups. Supernova gives student performers the chance to show off their talents from live music showcasing a variety of genres, including hip-hop, rock, and pop, to dance performances. Supernova serves as a platform for students to come together and&nbsp; better appreciate the cultural scene and celebrate the talents of students in NUS.&nbsp;&nbsp;"],
    industry: "Student Life",
    client: "1 Day",
    service: "NUS UTown Green",
    date: "15 August 2025",
    runBy: [
      { label: "Cultural Activities Club", href: "/clubs/cultural-activities", text: "Organises Supernova with NUSSU" },
      { label: "YST Conservatory Club", href: "/clubs/conservatory", text: "Music students and performers" },
      { label: "NUSSU Student Life", href: "/committees/student-life", text: "The committee behind Supernova" },
    ],
    cover: img("xDi3pMODivzxZ8ZFqN9jcIv1w.png", 804, 536, "NUSSU Supernova"),
    gallery: [
      img("xDi3pMODivzxZ8ZFqN9jcIv1w.png", 804, 536, "NUSSU Supernova"),
      img("fpXeVsxL9u7RIOIOpZ0b2OpP3Vg.jpg", 1920, 1080, "NUSSU Supernova photo 2"),
    ],
  },
];

export const workBySlug = (slug: string) => work.find((w) => w.slug === slug);
/** Framer's related-projects query: every other item in collection order, first three. */
export const relatedWork = (slug: string) => work.filter((w) => w.slug !== slug).slice(0, 3);
