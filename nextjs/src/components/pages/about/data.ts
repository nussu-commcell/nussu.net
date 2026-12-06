import { HOLDERS } from "@/components/about/data";

/** Role mailboxes published on the About page (they change each year with the Executive Committee). */
export const mailbox = (role: string) => HOLDERS.find((h) => h.role === role)?.email ?? "";

/** `[Role](mailto:...)` markup for the Rich helper. */
export const roleLink = (role: string) => `[${role}](mailto:${mailbox(role)})`;

export const ABOUT_CRUMB = { label: "About", href: "/about" };
export const HOME_CRUMB = { label: "Home", href: "/" };
