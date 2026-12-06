// Data for the /about page, lifted from the Framer publish (qa/framer/about.html). Images live in public/framer/.

export type Img = { file: string; w: number; h: number };

export const IMG = (file: string) => `/framer/${file}`;
/**
 * A body's logo with its background removed and scaled to the same visual weight as the others (600x600, transparent),
 * made by scripts/normalise-logos.py. Use it wherever logos sit side by side.
 */
export const LOGO_CLEAN = (file: string) => `/images/logos/${file.replace(/\.(png|jpe?g)$/i, "")}.webp`;

export type Holder = { name: string; role: string; email: string; img: Img; nameSize: number; compact?: boolean };

/** NUSSU Constitutional Position Holders. The 4th card is built slightly differently in Framer (no name wrapper, 20px name), kept as is. */
export const HOLDERS: Holder[] = [
  { name: "Stephen Chen Zhi Peng", role: "President", email: "nussu.president@u.nus.edu", img: { file: "Ak5tGqw3oOhdDk6QvpSBav7xBA.jpg", w: 3306, h: 4132 }, nameSize: 24 },
  { name: "Chong Xin Yu", role: "Vice-President (Internal)", email: "vicepresident.int@u.nus.edu", img: { file: "iDnGyMAvudroWrFBZaXkpwp1CUI.jpg", w: 3375, h: 4219 }, nameSize: 24 },
  { name: "Ling Chee Ying", role: "Vice-President (External)", email: "vicepresident.ext@u.nus.edu", img: { file: "D4gAVki7oTXN6J4uvBzG22IEYaM.jpg", w: 3391, h: 4239 }, nameSize: 24 },
  { name: "Carol Chin Kai Rou", role: "General Secretary", email: "gensec@u.nus.edu", img: { file: "0jZ4VDbzehipZFXENA45o1vxC0.jpg", w: 3329, h: 4161 }, nameSize: 20, compact: true },
  { name: "Jolene Koh Geak Ling", role: "Financial Secretary", email: "nussu.financialsec@u.nus.edu", img: { file: "J9JvrXvZlL52zN3owxSpyGs2aww.jpg", w: 3542, h: 4428 }, nameSize: 24 },
  { name: "Aimee Gracielle Gunawan", role: "Communications Secretary", email: "nussu.communicationssec@u.nus.edu", img: { file: "JKs8s7mezZLkUYcSP2n5y2jlbM.jpg", w: 3428, h: 4285 }, nameSize: 24 },
  { name: "Lee Hui Zhen", role: "Student Life Secretary", email: "studentlifesec@u.nus.edu", img: { file: "EEyPzUXtlzWE9eEfyI0sRg2Ng.jpg", w: 3501, h: 4376 }, nameSize: 24 },
  { name: "Treruangrachada Anantaya Kylin", role: "Student Welfare Secretary", email: "nussu.studentwelfaresec@u.nus.edu", img: { file: "4NlD4Sc5nFuEp9qdXaAqwf4U.jpg", w: 3437, h: 4296 }, nameSize: 24 },
];

/** A logo card. `href` is a site path (/clubs/<slug>, /halls/<slug>, ...) or, for a body with no page, its official page off the site. */
export type Club = { name: string; href?: string; img: Img; fit: "cover" | "contain"; fixed?: boolean };

/** NUSSU Committees. Each links to its /committees page; the Videography & Photography Committee has no page yet, so it links to its Instagram.
 *  The six NUSSU units (ISR, commIT, ARCEU, Global Relations, NVE, Special Projects) have no logo yet, so they are not shown. */
export const COMMITTEES: Club[] = [
  { name: "NUSSU Student Welfare", href: "/committees/student-welfare", img: { file: "x9aOPvXkt69JUgIFEksI7Ffl31k.jpg", w: 225, h: 225 }, fit: "cover" },
  { name: "NUSSU Student Life", href: "/committees/student-life", img: { file: "qEdNPUSHEnVKEKPUAIEP9OsiyHw.jpg", w: 150, h: 150 }, fit: "cover" },
  { name: "NUSSU Business Committee", href: "/committees/bizcom", img: { file: "IfmlJ0FkDelq2z4qiFxkjNbCfE.jpg", w: 150, h: 150 }, fit: "cover" },
  { name: "NUSSU The Ridge", href: "/committees/the-ridge", img: { file: "UK3ntgyQzsfw1odDoLboyuauIKM.jpg", w: 150, h: 150 }, fit: "cover" },
  { name: "NUSSU Videography & Photography Committee", href: "https://www.instagram.com/nussuvpc/", img: { file: "wJZMN85VIEKkJxzzSfOa2AdiI.jpg", w: 150, h: 150 }, fit: "cover" },
];

/** NUSSU Constituent Clubs. Cards flagged `fixed` have a fixed 224px picture in Framer (the others fill the cell). */
export const CLUBS: Club[] = [
  { name: "Students' Arts & Social Sciences Club", href: "/clubs/arts-and-social-sciences", img: { file: "S4QIfZtFKD2rsOQlxzDILX4zVM.png", w: 225, h: 225 }, fit: "cover", fixed: true },
  { name: "Students' Business Club", href: "/clubs/business", img: { file: "xwXgQSpCZGpIVOoGWQkjqxwF7Q.jpg", w: 139, h: 107 }, fit: "contain" },
  { name: "Students' Computing Club", href: "/clubs/computing", img: { file: "NIzTpsiHrqW9whNzZublMPIDss.png", w: 641, h: 740 }, fit: "contain" },
  { name: "Dental Club", href: "/clubs/dental", img: { file: "8SloJOpFwZHP4bifbvPAXNlGew.jpg", w: 214, h: 236 }, fit: "cover" },
  { name: "Students' Sports Club", href: "/clubs/sports", img: { file: "tKuVcELSa4a0TQLJ0MbP4DS2U.jpg", w: 255, h: 255 }, fit: "cover" },
  { name: "Law Club", href: "/clubs/law", img: { file: "dTBKyJKRDgYulvr06n34II7Quyc.png", w: 225, h: 225 }, fit: "cover" },
  { name: "Medicine & Nursing Club", href: "/clubs/medicine-and-nursing", img: { file: "Vph6xUEECAGsP0LgX1RY4TmTyAI.jpg", w: 189, h: 180 }, fit: "contain" },
  { name: "Students' Science Club", href: "/clubs/science", img: { file: "ouNM63VjhixrbHHxtG25PqfNzN0.png", w: 1920, h: 1080 }, fit: "cover" },
  { name: "College of Design and Engineering Club", href: "/clubs/design-and-engineering", img: { file: "9hzfQHaZquTMgLSIvP1RWph1mZE.png", w: 300, h: 300 }, fit: "cover" },
  { name: "Students' Political Association", href: "/clubs/political-association", img: { file: "gJgpSuGPHdzPOUVQnqGDfrT2lUY.png", w: 225, h: 225 }, fit: "cover" },
  { name: "Cultural Activities Club", href: "/clubs/cultural-activities", img: { file: "WraMY1EiR8N8voCyQqnOVxEmWg.jpg", w: 189, h: 169 }, fit: "contain" },
  { name: "YST Conservatory Club", href: "/clubs/conservatory", img: { file: "D3w9kNXzhY70LObl03RPpjFg.jpg", w: 200, h: 200 }, fit: "cover" },
  { name: "Students' Community Service Club", href: "/clubs/community-service", img: { file: "yoPaAoYROVjEmBsH5mxeJrxvpz0.png", w: 1200, h: 1000 }, fit: "contain" },
  { name: "NUS College Club", href: "/clubs/nus-college", img: { file: "WFivccMIy646IEY4oZ97NZPtJDk.png", w: 150, h: 82 }, fit: "contain" },
];

/** NUSSU Associate Bodies. Cards flagged `fixed` have a fixed 224px picture in Framer (the others fill the cell). */
export const ASSOCIATES: Club[] = [
  { name: "Eusoff Hall", href: "/halls/eusoff", img: { file: "XB69XceLNMdvyUJ6BsxMer4JHzg.png", w: 480, h: 553 }, fit: "cover", fixed: true },
  { name: "Kent Ridge Hall", href: "/halls/kent-ridge", img: { file: "RBigQyjZSUdsBKx5kWqrQG5U.png", w: 225, h: 225 }, fit: "cover", fixed: true },
  { name: "King Edward VII Hall", href: "/halls/king-edward-vii", img: { file: "MvoUot1xFlorlHEvVlbIXvMOtqE.png", w: 224, h: 224 }, fit: "contain" },
  { name: "Raffles Hall", href: "/halls/raffles", img: { file: "dcGP3TjJitzIYMyR5Srpln4uhA.png", w: 225, h: 225 }, fit: "cover" },
  { name: "Sheares Hall", href: "/halls/sheares", img: { file: "NSyqi0YXPlvmv7aN75yqKYjcJhk.png", w: 300, h: 262 }, fit: "cover" },
  { name: "Temasek Hall", href: "/halls/temasek", img: { file: "E8tsK5OfpXkM525IvUc50wr9ug.png", w: 225, h: 225 }, fit: "cover" },
  { name: "College of Alice & Peter Tan", href: "/colleges/capt", img: { file: "2T2waka2NJdgSnAV2HZBqQbuKFY.jpg", w: 900, h: 818 }, fit: "cover" },
  { name: "Residential College 4", href: "/colleges/rc4", img: { file: "SP8Zkd67bcY9ZQPk5tlxELSzhM.jpg", w: 224, h: 224 }, fit: "cover" },
  { name: "Tembusu College", href: "/colleges/tembusu", img: { file: "pjb21sYh1JXTm5vX1xSuVnOG0.jpg", w: 400, h: 400 }, fit: "contain" },
  { name: "Ridge View Residential College", href: "/colleges/rvrc", img: { file: "U2n9tuRvJAsDM1Z3KLm3m94hLk.jpg", w: 225, h: 222 }, fit: "cover" },
];

/** President's Message, one string of rich text (br, strong, em, a) per paragraph block. Links open in a new tab. */
export const MESSAGE: string[] = [
  "NUS Internal<br>NUSSU 01/26<br>19 January 2026<br>NUS Students",
  "<br><strong>Dear fellow students,</strong>",
  "<br>Welcome back to Semester 2! Hope the first week of school went well for you and that you had a restful holiday over the winter break. Semester 2 is often when many clubs and societies have a packed line-up of activities planned throughout these seventeen weeks before summer, so do keep a look out for them. Amidst your New Year’s goals setting, I encourage you to try out something new this semester!",
  "<br>In support of this aim, I want to share about the upcoming events and available resources the Union works to provide for students and student organisations.",
  "<br><strong>1. Events and Resources for Students</strong><br><br><strong>Events, Giveaways and Carnivals!</strong><br><br>NUSSU Welfare Projects, a subcommittee under the NUSSU Welfare Cell, has in store an array of activities aimed at promoting physical, mental and social wellbeing this semester. Ranging from treasure hunts, to timely midterm welfare and wellness workshops, these activities offer free opportunities for students to unwind, relax and meet new friends. You can keep yourself updated on when these activities take place by following the NUSSU Instagram page (@mynussu) and the NUSSU Welfare Instagram page (@nussuwelfare).<br><br>Similarly, NUSSU Business Committee (BIZCOM), a subcommittee under the NUSSU External Cell, will host a series of online giveaways as they engage with sponsors to provide us with freebies. Look out for their events by following their Instagram page (@nussubizcom).<br><br><br>",
  "<strong>NUSSU Student Life Cell Recruitment</strong><br><br>If you’re looking for a way to spend your summer meaningfully, consider the open roles at the Student Life Cell! Recruitment for Union Camp and Supernova – some of the largest interfaculty events in NUS, are still open. These committees are an excellent way to make new friends over the summer, while contributing back towards a vibrant student life for freshmen and undergraduates alike. Learn more about the open roles <a href=\"https://nusu.sharepoint.com/:w:/s/NUSSUStudentLifeCellAY2526-InternalandDevelopment/EVInoxN-oYNAnDZi5-RG438BHgWA2WMhQNP1PGWwwp65GQ?e=HFUouU\">here</a> and apply at: <a href=\"https://tinyurl.com/47thslcrecruitment\">https://tinyurl.com/47thslcrecruitment</a>.<br><br><br><strong>NUSSU Students’ Resilience Fund</strong><br><br>On another front, we also recognise the increasing anxieties around career and employment in the current landscape. While we continue to engage the relevant school offices for longer term policy proposals and support, the Union currently offers support for students looking to upskill themselves through online courses! You may receive up to $400 in reimbursement for certifications obtained via online courses taken between 1 Jan 2026 and 31 August 2026. Applications for the Resilience fund will open on 2 February 2026. Start working on your online courses now and keep a look out for more details when it opens by visiting our <a href=\"https://linktr.ee/myNUSSU\">LinkTree</a>!<br><br><br>",
  "<br><br><br>",
  "<strong>2. Resources for Student Organisations</strong><br><br><strong>NUSSU Council Funding</strong><br><br>To encourage a spirit of community vibrancy and student empowerment, the NUSSU Council Funding offers up to $1500 for student-led initiatives which benefit the NUS community at large. Our partnership with NUSOne this year allows us to support even more student projects. Applications for Council Funding are open now until 31 August 2026. For more details on the application process and terms, please visit: <a href=\"https://nusu-my.sharepoint.com/:w:/g/personal/scb00175_u_nus_edu/IQANKFR9pqKVQ7L7k6_upjHiAbQUVhvzU0vbJ5cpTZHZdOI\">NUSSU Council Funding</a>.<br><br><br><strong>NUSSU Space Credits Fund</strong><br><br>",
  "In collaboration with the Office of the Provost (PVO), the NUSSU Space Credits Fund is an initiative which seeks to alleviate the financial burden of venue booking within school compounds, for approved activities organised by registered student groups. Applications for Space Credits are open now until 31 August 2026. For more details on the application process and terms, please visit: <a href=\"https://nusu-my.sharepoint.com/:w:/g/personal/scb00175_u_nus_edu/IQDgWp-opYpFSKsQVEJDK_W8AUb4UDWkLsrEetvRDQgrlcQ?e=h40toT\">NUSSU Space Credits.</a><br><br><br>",
  "<strong>NUS Sustainability Guide</strong><br><br>In line with the Campus Sustainability Roadmap 2030, the NUS Sustainability Guide for Student-Led Events is the first university-wide, comprehensive resource designed for student organisations. Beginning from conversations between NUSSU and OSA in mid-2025, the guide offers practical tips on sustainable event planning and includes an actionable checklist for project directors to track the sustainability of their events. Please refer to the guide here: <a href=\"https://nus.edu/sustainability-guide\">https://nus.edu/sustainability-guide</a>.<br><br><br>",
  "<strong>Zoom Premium Licensing</strong><br><br>The NUSSU Licensed Zoom Accounts for NUS Student Leaders Scheme allows student groups to access Zoom Premium for their key appointment holders. For more details on the application process and terms, please visit: <a href=\"https://forms.office.com/r/GTfZTQMrag?origin=lprLink\">https://forms.office.com/r/2454kjtgbB?origin=lprLink</a>.<br><br><br>",
  "<strong>Adobe Creative Cloud Licensing</strong><br><br>The NUSSU Adobe Creative Cloud Licensing scheme allows NUS students to access the Adobe suite of services. Student leaders of registered student groups and organisations can apply for a semester-long licence, while all other undergraduates can apply for the license for a maximum of two months. To view the terms of application and/or apply, please visit: <a href=\"https://forms.office.com/r/2454kjtgbB?origin=lprLink\">https://forms.office.com/r/2454kjtgbB?origin=lprLink</a>.<br><br><br><em>*If you are unable to access any of the links, please visit </em><a href=\"https://linktr.ee/myNUSSU\"><em>https://linktr.ee/myNUSSU</em></a><em> or reach out to us!</em><br><br><br>",
  "<strong>3. Closing</strong><br><br>Finally, to all our athletes competing in the Inter-Hall Games (IHG), Inter-College Games (ICG) and Institute-Varsity-Polytechnic (IVP) Games, I wish you all the best as you compete valiantly and safely in your competitions!<br><br>To everyone, all the best for the semester – the Union is here to support you!",
  "<br><em>Warmest Regards,<br>Stephen Chen Zhi Peng<br>President<br>NUS Students’ Union<br>47th Executive Committe</em>",
];
/** Same text on phones: Framer wraps most of it in 24px spans inside a 20px block, so links stay 20px. */
export const MESSAGE_PHONE: string[] = [
  "<span class=\"s24\">NUS Internal</span><br><span class=\"s24\">NUSSU 01/26</span><br><span class=\"s24\">19 January 2026</span><br><span class=\"s24\">NUS Students</span>",
  "<br><span class=\"s24\"><strong>Dear fellow students,</strong></span>",
  "<br><span class=\"s24\">Welcome back to Semester 2! Hope the first week of school went well for you and that you had a restful holiday over the winter break. Semester 2 is often when many clubs and societies have a packed line-up of activities planned throughout these seventeen weeks before summer, so do keep a look out for them. Amidst your New Year’s goals setting, I encourage you to try out something new this semester!</span>",
  "<br><span class=\"s24\">In support of this aim, I want to share about the upcoming events and available resources the Union works to provide for students and student organisations.</span>",
  "<br><span class=\"s24\"><strong>1. Events and Resources for Students</strong></span><br><br><span class=\"s24\"><strong>Events, Giveaways and Carnivals!</strong></span><br><br><span class=\"s24\">NUSSU Welfare Projects, a subcommittee under the NUSSU Welfare Cell, has in store an array of activities aimed at promoting physical, mental and social wellbeing this semester. Ranging from treasure hunts, to timely midterm welfare and wellness workshops, these activities offer free opportunities for students to unwind, relax and meet new friends. You can keep yourself updated on when these activities take place by following the NUSSU Instagram page (@mynussu) and the NUSSU Welfare Instagram page (@nussuwelfare).</span><br><br><span class=\"s24\">Similarly, NUSSU Business Committee (BIZCOM), a subcommittee under the NUSSU External Cell, will host a series of online giveaways as they engage with sponsors to provide us with freebies. Look out for their events by following their Instagram page (@nussubizcom).</span><br><br><br>",
  "<span class=\"s24\"><strong>NUSSU Student Life Cell Recruitment</strong></span><br><br><span class=\"s24\">If you’re looking for a way to spend your summer meaningfully, consider the open roles at the Student Life Cell! Recruitment for Union Camp and Supernova – some of the largest interfaculty events in NUS, are still open. These committees are an excellent way to make new friends over the summer, while contributing back towards a vibrant student life for freshmen and undergraduates alike. Learn more about the open roles </span><a href=\"https://nusu.sharepoint.com/:w:/s/NUSSUStudentLifeCellAY2526-InternalandDevelopment/EVInoxN-oYNAnDZi5-RG438BHgWA2WMhQNP1PGWwwp65GQ?e=HFUouU\"><span class=\"s24\">here</span></a><span class=\"s24\"> and apply at: </span><a href=\"https://tinyurl.com/47thslcrecruitment\"><span class=\"s24\">https://tinyurl.com/47thslcrecruitment</span></a><span class=\"s24\">.</span><br><br><br><span class=\"s24\"><strong>NUSSU Students’ Resilience Fund</strong></span><br><br><span class=\"s24\">On another front, we also recognise the increasing anxieties around career and employment in the current landscape. While we continue to engage the relevant school offices for longer term policy proposals and support, the Union currently offers support for students looking to upskill themselves through online courses! You may receive up to $400 in reimbursement for certifications obtained via online courses taken between 1 Jan 2026 and 31 August 2026. Applications for the Resilience fund will open on 2 February 2026. Start working on your online courses now and keep a look out for more details when it opens by visiting our </span><a href=\"https://linktr.ee/myNUSSU\"><span class=\"s24\">LinkTree</span></a><span class=\"s24\">!</span><br><br><br>",
  "<br><br><br>",
  "<span class=\"s24\"><strong>2. Resources for Student Organisations</strong></span><br><br><span class=\"s24\"><strong>NUSSU Council Funding</strong></span><br><br><span class=\"s24\">To encourage a spirit of community vibrancy and student empowerment, the NUSSU Council Funding offers up to $1500 for student-led initiatives which benefit the NUS community at large. Our partnership with NUSOne this year allows us to support even more student projects. Applications for Council Funding are open now until 31 August 2026. For more details on the application process and terms, please visit: </span><a href=\"https://nusu-my.sharepoint.com/:w:/g/personal/scb00175_u_nus_edu/IQANKFR9pqKVQ7L7k6_upjHiAbQUVhvzU0vbJ5cpTZHZdOI\"><span class=\"s24\">NUSSU Council Funding</span></a><span class=\"s24\">.</span><br><br><br><span class=\"s24\"><strong>NUSSU Space Credits Fund</strong></span><br><br>",
  "<span class=\"s24\">In collaboration with the Office of the Provost (PVO), the NUSSU Space Credits Fund is an initiative which seeks to alleviate the financial burden of venue booking within school compounds, for approved activities organised by registered student groups. Applications for Space Credits are open now until 31 August 2026. For more details on the application process and terms, please visit: </span><a href=\"https://nusu-my.sharepoint.com/:w:/g/personal/scb00175_u_nus_edu/IQDgWp-opYpFSKsQVEJDK_W8AUb4UDWkLsrEetvRDQgrlcQ?e=h40toT\"><span class=\"s24\">NUSSU Space Credits.</span></a><br><br><br>",
  "<span class=\"s24\"><strong>NUS Sustainability Guide</strong></span><br><br><span class=\"s24\">In line with the Campus Sustainability Roadmap 2030, the NUS Sustainability Guide for Student-Led Events is the first university-wide, comprehensive resource designed for student organisations. Beginning from conversations between NUSSU and OSA in mid-2025, the guide offers practical tips on sustainable event planning and includes an actionable checklist for project directors to track the sustainability of their events. Please refer to the guide here: </span><a href=\"https://nus.edu/sustainability-guide\"><span class=\"s24\">https://nus.edu/sustainability-guide</span></a><span class=\"s24\">.</span><br><br><br>",
  "<span class=\"s24\"><strong>Zoom Premium Licensing</strong></span><br><br><span class=\"s24\">The NUSSU Licensed Zoom Accounts for NUS Student Leaders Scheme allows student groups to access Zoom Premium for their key appointment holders. For more details on the application process and terms, please visit: </span><a href=\"https://forms.office.com/r/GTfZTQMrag?origin=lprLink\"><span class=\"s24\">https://forms.office.com/r/2454kjtgbB?origin=lprLink</span></a><span class=\"s24\">.</span><br><br><br>",
  "<span class=\"s24\"><strong>Adobe Creative Cloud Licensing</strong></span><br><br><span class=\"s24\">The NUSSU Adobe Creative Cloud Licensing scheme allows NUS students to access the Adobe suite of services. Student leaders of registered student groups and organisations can apply for a semester-long licence, while all other undergraduates can apply for the license for a maximum of two months. To view the terms of application and/or apply, please visit: </span><a href=\"https://forms.office.com/r/2454kjtgbB?origin=lprLink\"><span class=\"s24\">https://forms.office.com/r/2454kjtgbB?origin=lprLink</span></a><span class=\"s24\">.</span><br><br><br><span class=\"s24\"><em>*If you are unable to access any of the links, please visit </em></span><a href=\"https://linktr.ee/myNUSSU\"><span class=\"s24\"><em>https://linktr.ee/myNUSSU</em></span></a><span class=\"s24\"><em> or reach out to us!</em></span><br><br><br>",
  "<span class=\"s24\"><strong>3. Closing</strong></span><br><br><span class=\"s24\">Finally, to all our athletes competing in the Inter-Hall Games (IHG), Inter-College Games (ICG) and Institute-Varsity-Polytechnic (IVP) Games, I wish you all the best as you compete valiantly and safely in your competitions!</span><br><br><span class=\"s24\">To everyone, all the best for the semester – the Union is here to support you!</span>",
  "<br><span class=\"s24\"><em>Warmest Regards,</em></span><em><br></em><span class=\"s24\"><em>Stephen Chen Zhi Peng</em></span><em><br></em><span class=\"s24\"><em>President</em></span><em><br></em><span class=\"s24\"><em>NUS Students’ Union</em></span><em><br></em><span class=\"s24\"><em>47th Executive Committe</em></span>",
];

/** Stats row. Labels keep Framer's spacing ("Events      Held" is wide on purpose, the label box is 88px wide). */
export const STATS = [
  { amount: "67+", label: "Changes Pushed" },
  { amount: "314+", label: "Events      Held" },
  { amount: "203", label: "Current Members" },
  { amount: "75", label: "Years of History" },
];

export const WORDS = ["Inclusive ", "Representative", "Credible"];

export const VISION = "To be a representative and inclusive institution advocating NUS students’ interests";
export const MISSION =
  "To foster receptive and engaging platforms promoting students' interests, bridging perspectives and nurturing global leaders of change";

/** ids of the two invisible marker sections that drive the scroll text */
export const MARKER_IDS = ["text-2", "text-3"] as const;
