/** The four Iconoir social icons used in the Footer (1.5 stroke, 24px grid, coloured by `currentColor`). */
const PATHS = {
  telegram: (
    <path
      d="M21 5L2 12.5l7 1M21 5l-2.5 15L9 13.5M21 5L9 13.5m0 0V19l3.249-3.277"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  tiktok: (
    <>
      <path d="M21 8v8a5 5 0 01-5 5H8a5 5 0 01-5-5V8a5 5 0 015-5h8a5 5 0 015 5z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 12a3 3 0 103 3V6c.333 1 1.6 3 4 3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  instagram: (
    <>
      <path d="M12 16a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 16V8a5 5 0 015-5h8a5 5 0 015 5v8a5 5 0 01-5 5H8a5 5 0 01-5-5z" stroke="currentColor" />
      <path d="M17.5 6.51l.01-.011" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  linkedin: (
    <>
      <path d="M21 8v8a5 5 0 01-5 5H8a5 5 0 01-5-5V8a5 5 0 015-5h8a5 5 0 015 5zM7 17v-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 17v-3.25M11 10v3.75m0 0c0-3.75 6-3.75 6 0V17M7 7.01l.01-.011" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
} as const;

export function SocialIcon({ icon }: { icon: keyof typeof PATHS }) {
  return (
    <svg
      width="100%"
      height="1.5em"
      strokeWidth={1.5}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      color="var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, #fafafa)"
      style={{ width: "100%", height: "100%", display: "inline" }}
      aria-hidden
    >
      {PATHS[icon]}
    </svg>
  );
}
