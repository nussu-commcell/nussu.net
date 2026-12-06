// The 14 NUSSU constituent clubs. Generated from docs/research/entities.json and the club drafts, then trimmed:
// anything marked TODO or "verify" there is left out. Facts from search excerpts keep `verified: false`.
export type Sourced = { text: string; source: string };
export type ClubLink = { label: string; url: string };
export type Club = {
  slug: string;
  name: string;
  short: string;
  /** Faculty clubs match a faculty or school; open clubs take any student. */
  kind: "faculty club" | "open club";
  serves: string;
  intro: string;
  facts: Sourced[];
  flagship: Sourced[];
  links: ClubLink[];
  join: string;
  keyword: { primary: string; volume: number | null };
  related: string[];
  /** Slugs of /work/<slug> pages. */
  events: string[];
  sources: string[];
  verified: boolean;
  seo: { title: string; description: string };
  updated: string;
};

export const clubs: Club[] = [
  {
    "slug": "arts-and-social-sciences",
    "name": "Students' Arts & Social Sciences Club",
    "short": "FASS Club",
    "kind": "faculty club",
    "serves": "undergraduates in the Faculty of Arts and Social Sciences (FASS)",
    "intro": "The Students' Arts & Social Sciences Club, known as the FASS Club, is the NUSSU constituent club for FASS students. If you study in FASS, you are already a member.",
    "facts": [
      {
        "text": "The club says it champions student welfare, the FASS identity, and learning and personal growth.",
        "source": "https://fass.nus.edu.sg/student-societies"
      },
      {
        "text": "Its welfare work covers events and programmes meant to improve the FASS student experience.",
        "source": "https://fass.nus.edu.sg/student-societies"
      },
      {
        "text": "FASS Club members helped run the FASS@CHS Open House in 2023, together with FASS student ambassadors and 18 other FASS student societies.",
        "source": "https://fass.nus.edu.sg/?p=23744"
      },
      {
        "text": "Past FASS Club freshman projects were Arts Camp, Arts O'Week and Arts Rag (the FASS version of RAG & Flag), with Arts Flag. These come from 2014 to 2022 sources.",
        "source": "https://www.nus-cnm.com/post/nus-fass-freshmen-orientation-programme-2022"
      },
      {
        "text": "Arts RAG Exposure Camp in 2023 was a four-day orientation camp for FASS freshmen, with summer sign-ups for dance, costume and float committees.",
        "source": "Telegram Arts Rag 2023 Announcements, 17 May to 26 Jun 2023"
      },
      {
        "text": "In 2026 Arts Orientation Week ran from 20 to 23 July, FASS RAG sign-ups ran from 18 June to 10 July and Arts RAG & Flag held open dance classes from 29 June to 1 July at the UTown Dance Studio.",
        "source": "Telegram NUSSU Freshman Orientation Programme 2026, 17 Jun 2026, and NUSSU Official Channel, 26 Jun 2026"
      }
    ],
    "flagship": [],
    "links": [
      {
        "label": "Club website",
        "url": "https://fassclub.org"
      },
      {
        "label": "NUSync page",
        "url": "https://nusync.nus.edu.sg/FASSClub/club_signup"
      },
      {
        "label": "Linktree",
        "url": "https://linktr.ee/fassclub"
      }
    ],
    "join": "FASS students are members automatically. To get updates and event news, follow the club through its website. Committee roles open each year.",
    "keyword": {
      "primary": "fass club nus",
      "volume": null
    },
    "related": [
      "business",
      "science",
      "political-association"
    ],
    "events": [
      "student-life-fair"
    ],
    "sources": [
      "https://fass.nus.edu.sg/student-societies",
      "https://fass.nus.edu.sg/?p=23744",
      "https://nussu.net/about",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "Telegram NUSSU Freshman Orientation Programme 2026, Jun to Jul 2026"
    ],
    "verified": false,
    "seo": {
      "title": "Students' Arts & Social Sciences Club (NUS)",
      "description": "The Students' Arts & Social Sciences Club, known as the FASS Club, is the NUSSU constituent club for FASS students."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "business",
    "name": "Students' Business Club",
    "short": "Business Club (Bizad Club)",
    "kind": "faculty club",
    "serves": "undergraduates at NUS Business School",
    "intro": "The Students' Business Club is the NUSSU constituent club for Business School students. Members of NUS Business School belong to it automatically.",
    "facts": [
      {
        "text": "The club, also called the NUS Bizad Club, is listed as co-running the annual Bizad Charity Run with the NUS Business School Alumni Association.",
        "source": "https://www.nus.edu.sg/alumnet/events/results/nus-bizad-charity-run-2026"
      },
      {
        "text": "The club runs the NUS Business Camp (NBC), which aims to build the Bizad spirit among freshmen. The 2026 Freshman Orientation Programme also lists a Business Pre-RAG Camp, and the listing does not name its organiser.",
        "source": "https://osa.nus.edu.sg/freshman-orientation-programme/"
      },
      {
        "text": "The 2026 Bizad Charity Run is the 16th. Its beneficiaries are the NUSBSA Bursary, the Student Experience Fund and Youth Guidance Outreach Services.",
        "source": "https://www.nus.edu.sg/alumnet/events/results/nus-bizad-charity-run-2026"
      },
      {
        "text": "NUS Business Orientation Week 2026 ran from 20 to 23 July, and business RAG sign-ups ran from 15 to 28 June.",
        "source": "Telegram NUSSU Freshman Orientation Programme 2026, 17 Jun and 5 Jul 2026"
      }
    ],
    "flagship": [
      {
        "text": "Bizad Charity Run, with the NUS Business School Alumni Association",
        "source": "https://www.nus.edu.sg/alumnet/events/results/nus-bizad-charity-run-2026"
      },
      {
        "text": "NUS Business Camp (NBC)",
        "source": "https://osa.nus.edu.sg/freshman-orientation-programme/"
      }
    ],
    "links": [
      {
        "label": "Bizad Charity Run site",
        "url": "https://www.bizadcharityrun.com"
      }
    ],
    "join": "Business School students are members automatically. Ask the club how to join a committee or subcommittee, and watch NUSSU's weekly emails for the Bizad Charity Run.",
    "keyword": {
      "primary": "nus business club",
      "volume": 10
    },
    "related": [
      "computing",
      "arts-and-social-sciences",
      "law"
    ],
    "events": [
      "rag-flag"
    ],
    "sources": [
      "https://www.nus.edu.sg/alumnet/events/results/nus-bizad-charity-run-2026",
      "https://osa.nus.edu.sg/freshman-orientation-programme/",
      "https://nussu.net/about",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "Telegram NUSSU Freshman Orientation Programme 2026, Jun to Jul 2026"
    ],
    "verified": false,
    "seo": {
      "title": "Students' Business Club (NUS)",
      "description": "The Students' Business Club is the NUSSU constituent club for Business School students."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "computing",
    "name": "Students' Computing Club",
    "short": "Computing Club",
    "kind": "faculty club",
    "serves": "undergraduates in the NUS School of Computing",
    "intro": "The Students' Computing Club is the student body of the School of Computing (SoC) and a NUSSU constituent club. SoC undergraduates are members automatically.",
    "facts": [
      {
        "text": "The School of Computing describes the club's mission as supporting all undergraduates during their time at SoC: enhancing welfare, providing leadership opportunities and linking students with the IT industry.",
        "source": "https://www.comp.nus.edu.sg/studentlife/clubs"
      },
      {
        "text": "It runs the Cyber-Gaming Festival, a national electronic gaming competition, and PoolFest, a recreational event for all NUS students.",
        "source": "https://www.comp.nus.edu.sg/studentlife/clubs"
      },
      {
        "text": "The club ran Meliorum in 2024, listed on the NUS OSA event pages.",
        "source": "https://osa.nus.edu.sg/event/meliorum-2024-by-nus-computing-club"
      },
      {
        "text": "A 2026 SoC slide deck lists events of the 28th committee: COMaraderie, Career Launchpad, E-Sports Night, exam welfare pack distribution, night cycling, an archery fun shoot and Computing Club merchandise.",
        "source": "https://www.comp.nus.edu.sg/wp-content/uploads/2026/07/Academic-Day-Sharing-2026.pdf"
      },
      {
        "text": "In 2026 the club's channel promoted Freshman Social Camp (16 to 19 June), Freshmen Orientation Week (21 to 24 July) and a Freshman Finale Camp, each with recruitment for group leaders.",
        "source": "Telegram NUS Students' Computing Club Announcement Channel, 17 May to 10 Jul 2026"
      },
      {
        "text": "SoC Flag 2026 sold club merchandise for the Community Chest (NCSS), took a booth at the Flag Carnival at 111 Somerset on 3 and 4 July and held an internal carnival at UTown on 8 August 2026. The club also hosted a World Cup watch party in July 2026.",
        "source": "Telegram NUS Students' Computing Club Announcement Channel, 6 Jul to 11 Aug 2026"
      }
    ],
    "flagship": [
      {
        "text": "Cyber-Gaming Festival",
        "source": "https://www.comp.nus.edu.sg/studentlife/clubs"
      },
      {
        "text": "PoolFest",
        "source": "https://www.comp.nus.edu.sg/studentlife/clubs"
      },
      {
        "text": "Meliorum (2024 edition)",
        "source": "https://osa.nus.edu.sg/event/meliorum-2024-by-nus-computing-club"
      }
    ],
    "links": [
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/NUSComputingClub/"
      },
      {
        "label": "Telegram announcements",
        "url": "https://t.me/nuscomputingclub"
      },
      {
        "label": "Club website",
        "url": "https://www.nuscomputing.com/"
      }
    ],
    "join": "SoC undergraduates are members automatically. The club's Telegram channel has posted subcommittee recruitment for publicity, welfare and academic liaison roles.",
    "keyword": {
      "primary": "nus computing club",
      "volume": 70
    },
    "related": [
      "business",
      "design-and-engineering",
      "science"
    ],
    "events": [
      "student-life-fair"
    ],
    "sources": [
      "https://www.comp.nus.edu.sg/studentlife/clubs",
      "https://osa.nus.edu.sg/event/meliorum-2024-by-nus-computing-club",
      "https://www.comp.nus.edu.sg/wp-content/uploads/2026/07/Academic-Day-Sharing-2026.pdf",
      "https://nussu.net/about",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "Telegram NUS Students' Computing Club Announcement Channel, Mar to Aug 2026"
    ],
    "verified": false,
    "seo": {
      "title": "Students' Computing Club (NUS)",
      "description": "The Students' Computing Club is the student body of the School of Computing (SoC) and a NUSSU constituent club."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "dental",
    "name": "Dental Club",
    "short": "Dental Club",
    "kind": "faculty club",
    "serves": "students of the NUS Faculty of Dentistry",
    "intro": "The Dental Club is the NUSSU constituent club of the Faculty of Dentistry. Dentistry students are members automatically.",
    "facts": [
      {
        "text": "Its outreach work includes oral health screenings for adults in the community and for migrant workers, according to the faculty site.",
        "source": "https://www.dentistry.nus.edu.sg/TEST/Education/Dental_Club.html"
      },
      {
        "text": "The club's welfare team runs Angel and Mortal, where students anonymously write encouraging notes to a classmate.",
        "source": "https://www.dentistry.nus.edu.sg/TEST/Education/Dental_Club.html"
      },
      {
        "text": "The faculty site lists the annual NUSMU Exchange with the dental faculty of the University of Malaya, and student attendance at the APDSA Congress.",
        "source": "https://www.dentistry.nus.edu.sg/ug/campus-life/"
      },
      {
        "text": "Faculty of Dentistry RAG sign-ups for 2026 ran from 15 to 26 June.",
        "source": "Telegram NUSSU Freshman Orientation Programme 2026, 17 Jun 2026"
      }
    ],
    "flagship": [
      {
        "text": "NUSMU Exchange (with University of Malaya)",
        "source": "https://www.dentistry.nus.edu.sg/ug/campus-life/"
      }
    ],
    "links": [],
    "join": "Dentistry students are members automatically.",
    "keyword": {
      "primary": "nus dental club",
      "volume": null
    },
    "related": [
      "medicine-and-nursing",
      "science",
      "law"
    ],
    "events": [
      "rag-flag"
    ],
    "sources": [
      "https://www.dentistry.nus.edu.sg/TEST/Education/Dental_Club.html",
      "https://www.dentistry.nus.edu.sg/ug/campus-life/",
      "https://nussu.net/about",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "Telegram NUSSU Freshman Orientation Programme 2026, 17 Jun 2026"
    ],
    "verified": false,
    "seo": {
      "title": "NUS Dental Club: Faculty of Dentistry Students' Club",
      "description": "The Dental Club is the NUSSU constituent club of the Faculty of Dentistry."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "law",
    "name": "Law Club",
    "short": "NUS Law Club",
    "kind": "faculty club",
    "serves": "students of the NUS Faculty of Law, including Masters, exchange and JD students at some events",
    "intro": "The Law Club is the NUSSU constituent club of the Faculty of Law. Its own site says its events and initiatives often reach Masters, exchange and JD students as well as undergraduates.",
    "facts": [
      {
        "text": "The Faculty's student life page lists the NUS Law Club with the Mooting & Debating Club, Justified and the Environmental Law Students Association.",
        "source": "https://law.nus.edu.sg/student-life-support/?p=13"
      },
      {
        "text": "A 2020 faculty brochure says the club's management committee and six subsidiary clubs run events all year, from the Law Careers Fair to Open Day, freshmen orientation and social events.",
        "source": "https://law.nus.edu.sg/student-life-support/?p=13"
      },
      {
        "text": "A Pro Bono Week site (2023 edition) is hosted under the club's domain.",
        "source": "https://pbg.nuslawclub.com/"
      },
      {
        "text": "The club's own site says it has 8 subsidiary clubs, the Freshmen Orientation Central Committee (FOCC) and interest groups. The subsidiary clubs are not named on the page.",
        "source": "https://nuslawclub.com"
      },
      {
        "text": "The Law Club Management Committee (LCMC) has Arts, Events, Internal Affairs, Publicity, Sports and Welfare sections.",
        "source": "https://nuslawclub.com"
      },
      {
        "text": "Faculty of Law RAG sign-ups for 2026 ran from 12 to 20 June.",
        "source": "Telegram NUSSU Freshman Orientation Programme 2026, 17 Jun 2026"
      }
    ],
    "flagship": [
      {
        "text": "Pro Bono Week (2023 edition)",
        "source": "https://pbg.nuslawclub.com/"
      }
    ],
    "links": [
      {
        "label": "Club website",
        "url": "https://nuslawclub.com"
      },
      {
        "label": "Instagram @nuslawclub",
        "url": "https://www.instagram.com/nuslawclub"
      },
      {
        "label": "LinkedIn",
        "url": "https://sg.linkedin.com/company/nus-law-club"
      },
      {
        "label": "President's mailbox",
        "url": "mailto:president@nuslawclub.com"
      }
    ],
    "join": "Law students are members automatically. See the club website for current events and committee information.",
    "keyword": {
      "primary": "nus law club",
      "volume": 30
    },
    "related": [
      "business",
      "arts-and-social-sciences",
      "political-association"
    ],
    "events": [
      "student-life-fair"
    ],
    "sources": [
      "https://nuslawclub.com",
      "https://law.nus.edu.sg/student-life-support/?p=13",
      "https://pbg.nuslawclub.com/",
      "https://nussu.net/about",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "Telegram NUSSU Freshman Orientation Programme 2026, 17 Jun 2026"
    ],
    "verified": false,
    "seo": {
      "title": "NUS Law Club: Faculty of Law Students' Club",
      "description": "The NUS Law Club is the NUSSU constituent club of the Faculty of Law: its camps, events, channels and how to get involved."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "medicine-and-nursing",
    "name": "Medicine and Nursing Club",
    "short": "MedNurse Club",
    "kind": "faculty club",
    "serves": "Medicine and Nursing students at the Yong Loo Lin School of Medicine",
    "intro": "The Medicine and Nursing Club, or MedNurse Club, represents Medicine and Nursing students at the Yong Loo Lin School of Medicine and in NUSSU.",
    "facts": [
      {
        "text": "NUS Nursing describes the club as representing both Medicine and Nursing students at the school and the Union, organising signature student life events and leading faculty-wide initiatives on student interests and concerns.",
        "source": "https://medicine.nus.edu.sg/nursing/?p=25713"
      },
      {
        "text": "NUSMedSoc's welfare directorate distributes welfare packs to students in collaboration with NUSSU and the MedNurse Club.",
        "source": "https://nusmedsoc.com/welfare"
      },
      {
        "text": "NUS Nursing students also have a Nursing Sub-Club, which runs a freshmen orientation camp in late June.",
        "source": "https://medicine.nus.edu.sg/nursing/?p=25713"
      },
      {
        "text": "The NUS Nursing Sub-Club has an Events committee and a Welfare-Logistics committee.",
        "source": "https://medicine.nus.edu.sg/nursing/?p=25713"
      },
      {
        "text": "NUSSU's FOP channel listed Yong Loo Lin School of Medicine RAG sign-ups from 8 June to 2 July 2026, and Flag events including a Flag Day (3 June to 21 July), an Autism Experiential Camp and a Social Leisure Day.",
        "source": "Telegram NUSSU Freshman Orientation Programme 2026, 17 and 20 Jun 2026"
      }
    ],
    "flagship": [],
    "links": [
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/mednurseclub/"
      }
    ],
    "join": "Medicine and Nursing students are members automatically. Contact the club through Instagram.",
    "keyword": {
      "primary": "nus medical club",
      "volume": null
    },
    "related": [
      "dental",
      "science",
      "nus-college"
    ],
    "events": [
      "exam-welfare-pack"
    ],
    "sources": [
      "https://medicine.nus.edu.sg/nursing/?p=25713",
      "https://nusmedsoc.com/welfare",
      "https://nussu.net/about",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "Telegram NUSSU Freshman Orientation Programme 2026, Jun 2026"
    ],
    "verified": false,
    "seo": {
      "title": "Medicine and Nursing Club (NUS)",
      "description": "The Medicine and Nursing Club, or MedNurse Club, represents Medicine and Nursing students at the Yong Loo Lin."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "science",
    "name": "Students' Science Club",
    "short": "Science Club",
    "kind": "faculty club",
    "serves": "undergraduates in the NUS Faculty of Science",
    "intro": "The Students' Science Club is the NUSSU constituent club for Faculty of Science students. If you study science, you are a member.",
    "facts": [
      {
        "text": "The Faculty of Science lists the club as the organiser of Science Orientation Week (SOW). The 2023 edition ran from 25 to 28 July and was described as the faculty's largest orientation camp.",
        "source": "https://www.science.nus.edu.sg/event/nus-students-science-club-science-orientation-week/"
      },
      {
        "text": "The club also lists SCI-FI (Science Freshmen Induction), which in 2023 ran on 7 and 8 August for freshmen who missed earlier orientation projects.",
        "source": "https://www.science.nus.edu.sg/event/nus-students-science-club-science-freshmen-induction-sci-fi/"
      },
      {
        "text": "The club has run the STEPUP! Charity Run-Walk as part of Flag.",
        "source": "https://www.science.nus.edu.sg/event/science-club-stepup-charity-run-walk-flag/"
      },
      {
        "text": "In the 2026 programme, OSA lists the Science Faculty Induction (SCI-FI) Camp from 3 to 6 August 2026.",
        "source": "https://osa.nus.edu.sg/freshman-orientation-programme/"
      },
      {
        "text": "The management committee has a Presidential Cell, Relations, Internal Affairs and Freshmen Orientation Projects. It runs 12 subcommittees, including Alumni Relations, Communications, Sports, Science Volunteer Corps, Welfare, Project Angel, Science Camp, Science Orientation Week, Receiving and Giving, Flag, FOPCC and Bash.",
        "source": "https://www.nussciencelife.com/welfare"
      },
      {
        "text": "Ten academic societies sit alongside the club, among them the Chemical Sciences Society, the Life Sciences Society, the Mathematics Society, the Physics Society and the Pharmaceutical Society.",
        "source": "https://www.nussciencelife.com/welfare"
      },
      {
        "text": "The club distributes the Exam Welfare Pack each semester before finals, made with NUSSU and sponsors.",
        "source": "https://www.nussciencelife.com/welfare"
      },
      {
        "text": "Science Orientation Week 2026 ran from 21 to 24 July, in person, for about $65.",
        "source": "Telegram NUSSU Official Channel, 18 Jun 2026"
      },
      {
        "text": "Horrifying Hex-periments, the club's Halloween event, ran on 27 to 29 October 2026 at the LT27 foyer, with booths from its subcommittees and academic societies.",
        "source": "Telegram NUS Science Club, 20 to 29 Oct 2026"
      },
      {
        "text": "The 47th Management Committee filled its first three roles through internal elections on 21 September 2026, livestreamed on YouTube, and opened a second co-option round in November. Subcommittee recruitment ran in rounds in October, for roles such as Alumni Relations, Communications, Sports, Welfare, Science Volunteer Corps, SOW, Flag and SCAMP.",
        "source": "Telegram NUS Science Club, 21 Sep to Nov 2026"
      },
      {
        "text": "The club held an Alumni-Student Networking Evening on 21 October 2026 and collected Exam Welfare Packs outside the LT27 foyer until 12 November 2026, with a matriculation card.",
        "source": "Telegram NUS Science Club, 6 Oct and 11 Nov 2026"
      }
    ],
    "flagship": [
      {
        "text": "Science Orientation Week",
        "source": "https://www.science.nus.edu.sg/event/nus-students-science-club-science-orientation-week/"
      },
      {
        "text": "SCI-FI camp",
        "source": "https://www.science.nus.edu.sg/event/nus-students-science-club-science-freshmen-induction-sci-fi/"
      },
      {
        "text": "STEPUP! Charity Run-Walk (Flag)",
        "source": "https://www.science.nus.edu.sg/event/science-club-stepup-charity-run-walk-flag/"
      }
    ],
    "links": [
      {
        "label": "Instagram @nussciclub",
        "url": "https://www.instagram.com/nussciclub"
      },
      {
        "label": "Welfare Instagram @nussciencewelfare",
        "url": "https://www.instagram.com/nussciencewelfare"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/nus.science.club"
      },
      {
        "label": "Telegram",
        "url": "https://t.me/NUSScienceClub"
      },
      {
        "label": "Club website",
        "url": "https://www.nussciencelife.com"
      },
      {
        "label": "Email",
        "url": "mailto:nusscienceclub@u.nus.edu"
      }
    ],
    "join": "Science students are members automatically. Orientation and committee sign-ups are announced through the faculty and the club's channels.",
    "keyword": {
      "primary": "nus science club",
      "volume": 30
    },
    "related": [
      "computing",
      "design-and-engineering",
      "medicine-and-nursing"
    ],
    "events": [
      "rag-flag"
    ],
    "sources": [
      "https://www.science.nus.edu.sg/event/nus-students-science-club-science-orientation-week/",
      "https://www.science.nus.edu.sg/event/nus-students-science-club-science-freshmen-induction-sci-fi/",
      "https://www.science.nus.edu.sg/event/science-club-stepup-charity-run-walk-flag/",
      "https://osa.nus.edu.sg/freshman-orientation-programme/",
      "https://nussu.net/about",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "Telegram NUS Science Club, Sep to Nov 2026"
    ],
    "verified": false,
    "seo": {
      "title": "Students' Science Club (NUS)",
      "description": "The Students' Science Club is the NUSSU constituent club for Faculty of Science students."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "design-and-engineering",
    "name": "College of Design and Engineering Club",
    "short": "CDE Club",
    "kind": "faculty club",
    "serves": "students of the NUS College of Design and Engineering (CDE)",
    "intro": "The College of Design and Engineering Club, or CDE Club, is the NUSSU constituent club for CDE students: architecture, design, industrial design, engineering and the built environment.",
    "facts": [
      {
        "text": "The CDE site says the club acts as a central hub for engagement, leadership and community-building across CDE's disciplines.",
        "source": "https://cde.nus.edu.sg/?p=2411"
      },
      {
        "text": "CDE Day is the club's flagship. A report on the fifth edition says over 900 people attended.",
        "source": "https://cde.nus.edu.sg/?p=60992"
      },
      {
        "text": "The CDE site lists sub-clubs under the CDE Club umbrella, including the Biomedical Engineering Club, the Building & Estate Management Society and the Chemical Engineering Students' Society, with Engin Club on the club page.",
        "source": "https://cde.nus.edu.sg/?p=2441"
      },
      {
        "text": "The club ran an International Relations Exposure Weekend, supported by NUS OSA and free to attend.",
        "source": "https://osa.nus.edu.sg/event/cde-club-international-relations-exposure-weekend"
      },
      {
        "text": "CDE's student life space, CDE To-Gather, is at TechnoEdge Level 3.",
        "source": "https://cde.nus.edu.sg/?p=1972"
      },
      {
        "text": "The club was established in 2022, from the merger of the Students' Engineering Club (Engin Club) and the Students' Design and Environment Club (DE Club).",
        "source": "https://cde.nus.edu.sg/student-life/cde_club"
      },
      {
        "text": "Sub-clubs on the CDE site: the Materials Science and Engineering Club, the Civil Engineering Club, the Engineering Science Programme sub-club, the Electrical & Computer Engineering Club and an Industrial Design Club.",
        "source": "https://cde.nus.edu.sg/student-life/cde_club"
      },
      {
        "text": "CDE Camp 2026 ran from 29 June to 1 July at $50, and CDE Orientation Week from 20 to 23 July 2026.",
        "source": "Telegram NUSSU Official Channel, 17 Jun 2026, and NUSSU Freshman Orientation Programme 2026, 5 Jul 2026"
      },
      {
        "text": "The club's fourth management committee was voted in on NUSync from 1 to 3 September 2025, and the Annual General Meeting on 10 September 2025 needed 50 members for quorum.",
        "source": "Telegram 3rd CDE Club, 31 Aug to 10 Sep 2025"
      }
    ],
    "flagship": [
      {
        "text": "CDE Day",
        "source": "https://cde.nus.edu.sg/?p=60992"
      },
      {
        "text": "International Relations Exposure Weekend",
        "source": "https://osa.nus.edu.sg/event/cde-club-international-relations-exposure-weekend"
      }
    ],
    "links": [
      {
        "label": "CDE Club page",
        "url": "https://cde.nus.edu.sg/student-life/cde_club"
      },
      {
        "label": "Instagram @nuscdeclub",
        "url": "https://www.instagram.com/nuscdeclub/"
      }
    ],
    "join": "CDE students are members automatically. Sub-clubs and committees recruit separately. The CDE Office of Student Life is at cde.student.life@nus.edu.sg (this is the faculty office, not the club).",
    "keyword": {
      "primary": "nus cde club",
      "volume": 320
    },
    "related": [
      "computing",
      "science",
      "business"
    ],
    "events": [
      "union-camp"
    ],
    "sources": [
      "https://cde.nus.edu.sg/?p=2411",
      "https://cde.nus.edu.sg/?p=2441",
      "https://cde.nus.edu.sg/?p=60992",
      "https://osa.nus.edu.sg/event/cde-club-international-relations-exposure-weekend",
      "https://cde.nus.edu.sg/?p=1972",
      "https://nussu.net/about",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "Telegram NUSSU Freshman Orientation Programme 2026, 5 Jul 2026"
    ],
    "verified": false,
    "seo": {
      "title": "College of Design and Engineering Club (NUS)",
      "description": "The College of Design and Engineering Club, or CDE Club, is the NUSSU constituent club for CDE students: architecture, design, industrial design,."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "conservatory",
    "name": "YST Conservatory Club",
    "short": "Conservatory Club",
    "kind": "faculty club",
    "serves": "students of the Yong Siew Toh Conservatory of Music",
    "intro": "The YST Conservatory Club is the NUSSU constituent club for students of the Yong Siew Toh Conservatory of Music.",
    "facts": [
      {
        "text": "NUSSU lists the YST Conservatory Club as a constituent club, and Regulation 9 lists a Students' Conservatory Club.",
        "source": "https://nussu.net/about"
      },
      {
        "text": "The Conservatory runs student-facing music programmes of its own, such as Soundbites, where students programme their own concerts, and Wednesday Noon Recitals. These are Conservatory programmes, not club events.",
        "source": "https://www.ystmusic.nus.edu.sg/event/soundbites-090326"
      },
      {
        "text": "The club was set up in 2018 with the election of its first Student Management Committee. Every registered YST undergraduate is automatically a member of NUSSU and the Conservatory Club.",
        "source": "https://ystmusic.nus.edu.sg/student-leadership"
      },
      {
        "text": "Its remit covers student engagement, promoting students' interests, awareness of school policies, welfare activities and feedback on student life.",
        "source": "https://ystmusic.nus.edu.sg/student-leadership"
      }
    ],
    "flagship": [],
    "links": [
      {
        "label": "Instagram @yststudentlife",
        "url": "https://www.instagram.com/yststudentlife/"
      }
    ],
    "join": "Conservatory students are members automatically.",
    "keyword": {
      "primary": "yst conservatory club",
      "volume": null
    },
    "related": [
      "cultural-activities",
      "arts-and-social-sciences",
      "nus-college"
    ],
    "events": [
      "supernova"
    ],
    "sources": [
      "https://nussu.net/about",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "https://www.ystmusic.nus.edu.sg/event/soundbites-090326"
    ],
    "verified": false,
    "seo": {
      "title": "YST Conservatory Club (NUS)",
      "description": "The YST Conservatory Club is the NUSSU constituent club for students of the Yong Siew Toh Conservatory of Music.."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "nus-college",
    "name": "NUS College Club",
    "short": "NUS College Club",
    "kind": "faculty club",
    "serves": "students of NUS College",
    "intro": "The NUS College Club is the NUSSU constituent club for NUS College (NUSC) students.",
    "facts": [
      {
        "text": "NUS College describes its student club as steered by a management committee, with Cultural Arts and Sports Directorates that organise activities, alongside student-initiated events.",
        "source": "https://nuscollege.nus.edu.sg/college-life/student-life"
      },
      {
        "text": "'Wednesdays at NUSC' consolidates student and staff-led events into a regular weekly schedule.",
        "source": "https://news.nus.edu.sg/at-nus-college-wednesdays-are-for-community/"
      },
      {
        "text": "NUSC sports clubs listed by the college include Touch Rugby, Track, Ultimate and Volleyball.",
        "source": "https://nuscollege.nus.edu.sg/college-life/student-life"
      },
      {
        "text": "The club's Presidential Directorate covers Community Engagement, Communications, Training, Alumni Relations, the NUSC Wiki and the NUSC Mascot. A Secretariat supports the committee.",
        "source": "https://nuscollege.nus.edu.sg/college-life/student-life"
      },
      {
        "text": "Interest groups listed by the college include NUSC Ultimate, Volleyball, Track, Netball, Touch Rugby, Mandopop, Philosophy Club, NUSCinema, Salam and NUSCamera.",
        "source": "https://nuscollege.nus.edu.sg/college-life/student-life"
      },
      {
        "text": "NUS College Onboarding and Welcome (NOW!) Orientation Week 2026 ran from 27 to 31 July.",
        "source": "Telegram NUSSU Freshman Orientation Programme 2026, 5 Jul 2026"
      },
      {
        "text": "The fifth NUS College Club opened committee recruitment in September 2026, and NUSC welfare ran Exam Welfare Pack rounds with NUSSU in November 2026.",
        "source": "Telegram NUS College Club welfare channel, Sep and Nov 2026"
      }
    ],
    "flagship": [
      {
        "text": "Wednesdays at NUSC",
        "source": "https://news.nus.edu.sg/at-nus-college-wednesdays-are-for-community/"
      }
    ],
    "links": [
      {
        "label": "NUS College student life",
        "url": "https://nuscollege.nus.edu.sg/college-life/student-life"
      }
    ],
    "join": "NUS College students are members automatically. The college's onboarding programme, NOW!, welcomes new and senior students to its events.",
    "keyword": {
      "primary": "nus college club",
      "volume": null
    },
    "related": [
      "arts-and-social-sciences",
      "science",
      "medicine-and-nursing"
    ],
    "events": [
      "union-camp"
    ],
    "sources": [
      "https://nuscollege.nus.edu.sg/college-life/student-life",
      "https://news.nus.edu.sg/at-nus-college-wednesdays-are-for-community/",
      "https://nussu.net/about",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "Telegram NUSSU Freshman Orientation Programme 2026, 5 Jul 2026"
    ],
    "verified": false,
    "seo": {
      "title": "NUS College Club (NUS)",
      "description": "The NUS College Club is the NUSSU constituent club for NUS College (NUSC) students.."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "sports",
    "name": "Students' Sports Club",
    "short": "Sports Club",
    "kind": "open club",
    "serves": "all NUS students who play, organise or support sport (membership is optional)",
    "intro": "The Students' Sports Club is a NUSSU constituent club open to any student. It is best known as the organiser of the Inter-Faculty Games.",
    "facts": [
      {
        "text": "OSA lists the Students' Sports Club as organiser of the Inter-Faculty Games (IFG), with OSA as supporter.",
        "source": "https://osa.nus.edu.sg/event/inter-faculty-games-ifg/"
      },
      {
        "text": "An IFG organising committee recruited on NUSync for the 2025 edition.",
        "source": "https://osa.nus.edu.sg/event/inter-faculty-games-ifg/"
      },
      {
        "text": "The Inter-Hall Games are run by the six halls, not by the club.",
        "source": "https://temasek.nus.edu.sg/event/ihg/"
      },
      {
        "text": "OSA says the club has 18 member groups and five signature events. The page does not list them, and Sports Club Day 2024 grouped the groups into land, indoor, water and martial arts.",
        "source": "https://osa.nus.edu.sg/experience-communities/sports"
      },
      {
        "text": "The 47th Management Committee has seven cells: Presidential, Secretariat, Finance, Marketing, Publicity, Welfare and Projects. Nominations for it and for the club's NUSSU Exco Rep ran from 12 to 18 August 2026, with a Welcome Tea on 15 August, a second round on 24 to 26 August and co-option days in September.",
        "source": "Telegram NUS Sports Club, 12 Aug to 12 Sep 2026"
      },
      {
        "text": "In 2026 the club's channel covered the Inter-Faculty Games (captains, volunteers and a closing ceremony), NUS Biathlon on 30 May at Sentosa, SunNUS at Siloso Beach with a Team Sports Series and SplashOut water activities, NUS Sports Camp for freshmen, RunNUS on 19 September at UTown with a new 2 km fun run, and BoulderActive on 9 to 11 October.",
        "source": "Telegram NUS Sports Club, 6 Apr to 20 Jul 2026"
      },
      {
        "text": "At Student Life Fair 2026 the club promoted 56 TeamNUS sports booths on 12 and 13 August.",
        "source": "Telegram NUS Sports Club, 6 Aug 2026"
      }
    ],
    "flagship": [
      {
        "text": "Inter-Faculty Games (IFG)",
        "source": "https://osa.nus.edu.sg/event/inter-faculty-games-ifg/"
      }
    ],
    "links": [
      {
        "label": "OSA IFG page",
        "url": "https://osa.nus.edu.sg/event/inter-faculty-games-ifg/"
      },
      {
        "label": "Instagram @runnus",
        "url": "https://www.instagram.com/runnus/"
      },
      {
        "label": "Instagram @sunnus_official",
        "url": "https://www.instagram.com/sunnus_official/"
      },
      {
        "label": "Instagram @nussportscamp",
        "url": "https://www.instagram.com/nussportscamp/"
      },
      {
        "label": "Instagram @official_ifg",
        "url": "https://www.instagram.com/official_ifg/"
      },
      {
        "label": "Instagram @nussportsclub",
        "url": "https://www.instagram.com/nussportsclub/"
      }
    ],
    "join": "Membership is optional. Watch NUSync for organising committee recruitment each year.",
    "keyword": {
      "primary": "nus sports club",
      "volume": 70
    },
    "related": [
      "cultural-activities",
      "community-service",
      "political-association"
    ],
    "events": [
      "student-life-fair"
    ],
    "sources": [
      "https://osa.nus.edu.sg/event/inter-faculty-games-ifg/",
      "https://osa.nus.edu.sg/event/inter-faculty-games-2024",
      "https://temasek.nus.edu.sg/event/ihg/",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "https://nussu.net/about",
      "Telegram NUS Sports Club, Apr to Sep 2026"
    ],
    "verified": false,
    "seo": {
      "title": "Students' Sports Club (NUS)",
      "description": "The Students' Sports Club is a NUSSU constituent club open to any student."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "cultural-activities",
    "name": "Cultural Activities Club",
    "short": "CAC",
    "kind": "open club",
    "serves": "all NUS students interested in arts and culture (membership is optional)",
    "intro": "The Cultural Activities Club (CAC) is a NUSSU constituent club for arts and culture. It co-produces Supernova with NUSSU.",
    "facts": [
      {
        "text": "OSA describes CAC as a non-faculty club under NUSSU dedicated to promoting arts and culture on campus.",
        "source": "https://nus.campuslabs.com/engage/organization/nus-students-cultural-activities-club"
      },
      {
        "text": "Supernova: Rising Star is co-produced by OSA, University Campus Infrastructure, NUSSU and CAC. The 2026 edition was held at Town Green, UTown.",
        "source": "https://osa.nus.edu.sg/event/supernova-rising-star-2026"
      },
      {
        "text": "CAC leads OVERDRIVE, one of 28 programmes in the NUS Arts Festival in the year OSA reported.",
        "source": "https://osa.nus.edu.sg/stories/overdrive-2026"
      },
      {
        "text": "CAC describes itself as a non-faculty club under NUSSU that bridges the arts among students of varying interests and expertise. Its flagship events are Supernova and OVERDRIVE, and it is building an on-campus arts website called Artcyclopedia.",
        "source": "Telegram NUS Students' Cultural Activities Club (CAC), 16 Aug 2026"
      },
      {
        "text": "OVERDRIVE 2026 ran on 11 March 2026 at the Central Library Forum, 3pm to 10pm, under the theme Drifting Through Dimensions. OVERDRIVE 2027, titled Intertidal, is on 22 and 23 March 2027, with open calls to performers (to 5 November 2026) and to visual and literary artists (to 1 December 2026).",
        "source": "Telegram NUS Students' Cultural Activities Club (CAC), 8 Jan to 24 Nov 2026"
      },
      {
        "text": "The CAC Creators' Grant funds NUS undergraduate arts groups with up to 100% of the proposed budget or $1,000, whichever is lower, plus publicity and space. Round 1 for events ending by 14 March 2027 closed on 31 October 2026.",
        "source": "Telegram NUS Students' Cultural Activities Club (CAC), 29 Sep 2026"
      },
      {
        "text": "CAC runs beginner arts workshops in its clubroom at Yusof Ishak House (YIH 04-01), including stop motion animation on 28 January 2026 and linocut printmaking on 18 March 2026.",
        "source": "Telegram NUS Students' Cultural Activities Club (CAC), Jan to Mar 2026"
      }
    ],
    "flagship": [
      {
        "text": "Supernova: Rising Star (with NUSSU)",
        "source": "https://osa.nus.edu.sg/event/supernova-rising-star-2026"
      },
      {
        "text": "OVERDRIVE, part of the NUS Arts Festival",
        "source": "https://osa.nus.edu.sg/stories/overdrive-2026"
      }
    ],
    "links": [
      {
        "label": "Telegram",
        "url": "https://t.me/nuscac"
      },
      {
        "label": "Instagram @NUS_CAC",
        "url": "https://www.instagram.com/NUS_CAC/"
      },
      {
        "label": "OVERDRIVE Instagram @overdrive_nuscac",
        "url": "https://www.instagram.com/overdrive_nuscac/"
      },
      {
        "label": "Supernova Instagram @nussupernova",
        "url": "https://www.instagram.com/nussupernova/"
      }
    ],
    "join": "Membership is optional. CAC and the Student Life Cell recruit for Supernova each year.",
    "keyword": {
      "primary": "nus cultural activities club",
      "volume": null
    },
    "related": [
      "sports",
      "conservatory",
      "community-service"
    ],
    "events": [
      "supernova"
    ],
    "sources": [
      "https://nus.campuslabs.com/engage/organization/nus-students-cultural-activities-club",
      "https://osa.nus.edu.sg/event/supernova-rising-star-2025/",
      "https://osa.nus.edu.sg/event/supernova-rising-star-2026",
      "https://osa.nus.edu.sg/stories/overdrive-2026",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "https://nussu.net/about",
      "Telegram NUS Students' Cultural Activities Club (CAC), 2023 to 2026"
    ],
    "verified": false,
    "seo": {
      "title": "Cultural Activities Club (NUS)",
      "description": "The Cultural Activities Club (CAC) is a NUSSU constituent club for arts and culture."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "community-service",
    "name": "Students' Community Service Club",
    "short": "CSC",
    "kind": "open club",
    "serves": "all NUS students who want to volunteer (membership is optional)",
    "intro": "The Students' Community Service Club (CSC) is the NUSSU constituent club for volunteering. It runs regular programmes and special projects with the community.",
    "facts": [
      {
        "text": "OSA has reported 13 Regular Volunteering Programmes, two Special Projects and one Exploratory Programme in a single festive period.",
        "source": "https://osa.nus.edu.sg/story/nus-students-community-service-club-brightens-lives-during-the-festive-season"
      },
      {
        "text": "Projects named by OSA include Havenue (with patients at HCA Hospice), Grant-A-Wish (a Christmas project for young community members), CSC Day, Paint-A-Home, We Are One (the first NUS project for migrant workers), Project T.H.E.S. and the L-derly Befrienders.",
        "source": "https://osa.nus.edu.sg/story/nus-students-community-service-club-brightens-lives-during-the-festive-season"
      },
      {
        "text": "OSA also describes CSC's annual Colours Awards for outstanding volunteers.",
        "source": "https://osa.nus.edu.sg/story/nus-students-community-service-club-brightens-lives-during-the-festive-season"
      },
      {
        "text": "The club runs three kinds of project: regular volunteering programmes (for example Havenue, Yishun Reading Odyssey and TEACH!), special projects (for example Paint-A-Home and CSC Day) and exploratory programmes (LEAP, Techtonic and Helping Hands).",
        "source": "https://nussuwebsite-broadcast.netlify.app/010124"
      },
      {
        "text": "Its Community Carnival presented 13 projects in January 2025 and 8 booths in January 2026.",
        "source": "https://nussuwebsite-broadcast.netlify.app/270125"
      },
      {
        "text": "In June and July 2026 the club recruited project directors for regular volunteering programmes including Project Dayspring, BHID, SO-NUS, Project SilverLight, Project In My Heart, Project heART, MINDSville@Napiri and Project A.C.E.",
        "source": "Telegram NUS CSC, 19 Jun to 4 Jul 2026"
      },
      {
        "text": "Its 2026 special projects included Project WAO VII, with migrant workers on 28 June and 12 July, and Paint-A-Home XXVI. Exploratory programmes included Project GEM and Helping Hands SG, and the LEAP initiative Techtonic teaches seniors digital skills.",
        "source": "Telegram NUS CSC, 20 Jun to 7 Jul 2026"
      },
      {
        "text": "The club marked its 24th anniversary in June 2026 and opened nominations for the Colours Award in July 2026.",
        "source": "Telegram NUS CSC, 29 Jun and 6 Jul 2026"
      }
    ],
    "flagship": [
      {
        "text": "Paint-A-Home",
        "source": "https://osa.nus.edu.sg/story/nus-students-community-service-club-brightens-lives-during-the-festive-season"
      },
      {
        "text": "Havenue and Grant-A-Wish (festive season)",
        "source": "https://osa.nus.edu.sg/story/nus-students-community-service-club-brightens-lives-during-the-festive-season"
      },
      {
        "text": "Colours Awards",
        "source": "https://osa.nus.edu.sg/story/nus-students-community-service-club-brightens-lives-during-the-festive-season"
      }
    ],
    "links": [
      {
        "label": "Instagram @nuscsc",
        "url": "https://www.instagram.com/nuscsc"
      },
      {
        "label": "Club website",
        "url": "https://nus-csc.org/"
      }
    ],
    "join": "Membership is optional. Volunteer programmes recruit each semester.",
    "keyword": {
      "primary": "nus community service club",
      "volume": 30
    },
    "related": [
      "sports",
      "cultural-activities",
      "political-association"
    ],
    "events": [
      "rag-flag"
    ],
    "sources": [
      "https://osa.nus.edu.sg/story/nus-students-community-service-club-brightens-lives-during-the-festive-season",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "https://nussu.net/about",
      "Telegram NUS CSC, Jun to Jul 2026"
    ],
    "verified": false,
    "seo": {
      "title": "Students' Community Service Club (NUS)",
      "description": "The Students' Community Service Club (CSC) is the NUSSU constituent club for volunteering."
    },
    "updated": "2026-12-03"
  },
  {
    "slug": "political-association",
    "name": "Students' Political Association",
    "short": "NUSPA",
    "kind": "open club",
    "serves": "NUS undergraduates who are Singapore citizens (membership is optional)",
    "intro": "The Students' Political Association (NUSPA) runs political events for NUS undergraduates. Under NUS rules it is the only constituent body that may speak on political matters.",
    "facts": [
      {
        "text": "NUSPA describes itself as a non-partisan group founded in 1976.",
        "source": "https://nus.campuslabs.com/engage/organization/nuspa"
      },
      {
        "text": "Recurring events named in its materials include the Kent Ridge Ministerial Forum, the ASEAN Forum, the Top Guns Forum, the Chancellor's Challenge Shield and a debate series.",
        "source": "https://nus.campuslabs.com/engage/organization/nuspa"
      },
      {
        "text": "It publishes The Convergence, and runs ReadNUS with NUS Libraries.",
        "source": "https://nus.campuslabs.com/engage/organization/nuspa"
      },
      {
        "text": "Membership is confined to Union members who are Singapore citizens.",
        "source": "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf"
      },
      {
        "text": "Statute 5 allows only NUSPA to make pronouncements on matters of a political nature.",
        "source": "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Statute05.pdf"
      },
      {
        "text": "The Singapore Model Cabinet, run by the Students' Political Association, took sign-ups to 29 June 2026 for sessions on 4, 11 and 12 July at UTown. It is open to students from universities, junior colleges, polytechnics and ITEs.",
        "source": "Telegram NUSSU Official Channel, 26 Jun 2026"
      }
    ],
    "flagship": [
      {
        "text": "Kent Ridge Ministerial Forum",
        "source": "https://nus.campuslabs.com/engage/organization/nuspa"
      },
      {
        "text": "Top Guns Forum",
        "source": "https://theridge.sg/?p=1575"
      }
    ],
    "links": [
      {
        "label": "Contact email",
        "url": "mailto:nuspa.president@u.nus.edu"
      },
      {
        "label": "Telegram",
        "url": "https://t.me/nuspasg"
      }
    ],
    "join": "Open to NUS undergraduates who are Singapore citizens. Follow its Telegram channel for events and recruitment.",
    "keyword": {
      "primary": "nus political association",
      "volume": 10
    },
    "related": [
      "law",
      "arts-and-social-sciences",
      "community-service"
    ],
    "events": [
      "student-life-fair"
    ],
    "sources": [
      "https://nus.campuslabs.com/engage/organization/nuspa",
      "https://theridge.sg/?p=1575",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Regn09.pdf",
      "https://www.nus.edu.sg/registrar/docs/info/administrative-policies-procedures/Statute05.pdf",
      "Telegram NUSSU Official Channel, 26 Jun 2026"
    ],
    "verified": false,
    "seo": {
      "title": "Students' Political Association (NUS)",
      "description": "The Students' Political Association (NUSPA) runs political events for NUS undergraduates."
    },
    "updated": "2026-12-03"
  }
];

export const clubBySlug = (slug: string) => clubs.find((c) => c.slug === slug);
export const relatedClubs = (slug: string) =>
  (clubBySlug(slug)?.related ?? []).map((s) => clubBySlug(s)).filter((c): c is Club => Boolean(c));
