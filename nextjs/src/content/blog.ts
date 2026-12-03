// Framer CMS collection "Blog" (8 posts), copied from each post's SSR HTML.
// Order is the collection order Framer uses (newest-first list on /resources and the Prev / Next picks).
// The post body is a full-width embed of a hosted broadcast page, exactly like the Framer template.
export type BlogBlock = { type: "embed"; src: string };
export type BlogPost = {
  slug: string;
  title: string;
  /** Display date as Framer formats it, e.g. "March 11, 2025". */
  date: string;
  category: string;
  /** Social preview / cover image (the site default: posts have no image of their own). */
  image: string;
  excerpt?: string;
  body: BlogBlock[];
};

const OG = "/framer/PjJWyXEOzofwiaTdp31lFa4UIw.png";

export const posts: BlogPost[] = [
  {
    slug: "dive-into-creativity-arts-fest-workshops-unmissable-events-this-week",
    title: "🎨 Dive Into Creativity: Arts Fest, Workshops, & Unmissable Events This Week! 🗓️🌟",
    date: "March 11, 2025",
    category: "Events",
    image: OG,
    body: [{ type: "embed", src: "https://nussuwebsite-broadcast.netlify.app/110325" }],
  },
  {
    slug: "explore-create-connect-global-fest-entrepreneurship-more-this-week",
    title: "🌍✨ Explore, Create, Connect: Global Fest, Entrepreneurship, & More This Week! 🗓️🌟",
    date: "July 08, 2024",
    category: "Events",
    image: OG,
    body: [{ type: "embed", src: "https://nussuwebsite-broadcast.netlify.app/170325.html" }],
  },
  {
    slug: "discover-create-connect-open-house-arts-fest-exciting-events-await",
    title: "🌟 Discover, Create, Connect: Open House, Arts Fest, & Exciting Events Await! 🎉📅",
    date: "June 12, 2024",
    category: "Events",
    image: OG,
    body: [{ type: "embed", src: "https://nussuwebsite-broadcast.netlify.app/030325" }],
  },
  {
    slug: "stay-connected-volunteer-drives-fundraisers-inspiring-events-this-week",
    title: "✨ Stay Connected: Volunteer Drives, Fundraisers, & Inspiring Events This Week! 🚀🎉",
    date: "December 18, 2024",
    category: "Events",
    image: OG,
    body: [{ type: "embed", src: "https://nussuwebsite-broadcast.netlify.app/240225" }],
  },
  {
    slug: "don-t-miss-out-nussu-union-camp-recruitment-nus-career-fest-2025-exciting-events-this-week",
    title: "🌟 Don’t Miss Out: NUSSU Union Camp Recruitment, NUS Career Fest 2025, & Exciting Events This Week! 🗓️✨",
    date: "December 05, 2024",
    category: "Events",
    image: OG,
    body: [{ type: "embed", src: "https://nussuwebsite-broadcast.netlify.app/170225" }],
  },
  {
    slug: "exciting-events-this-week-festive-celebrations-career-opportunities-more",
    title: "🔥 Exciting Events This Week: Festive Celebrations, Career Opportunities & More! 🎭🚀",
    date: "November 28, 2024",
    category: "Events",
    image: OG,
    body: [{ type: "embed", src: "https://nussuwebsite-broadcast.netlify.app/100225.html" }],
  },
  {
    slug: "this-week-s-key-events-valentine-s-concert-career-fests-more",
    title: "🎉 This Week’s Key Events: Valentine’s Concert, Career Fests, & More! 🗓️✨",
    date: "November 14, 2024",
    category: "Events",
    image: OG,
    body: [{ type: "embed", src: "https://nussuwebsite-broadcast.netlify.app/030225.html" }],
  },
  {
    slug: "fresh-updates-discover-this-week-s-highlights",
    title: "✨ Fresh Updates: Discover This Week’s Highlights!",
    date: "September 22, 2024",
    category: "Events",
    image: OG,
    body: [{ type: "embed", src: "https://nussuwebsite-broadcast.netlify.app/270125.html" }],
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
/** Framer's "Prev / Next" list: the first two other posts in collection order. */
export const otherPosts = (slug: string) => posts.filter((p) => p.slug !== slug).slice(0, 2);
