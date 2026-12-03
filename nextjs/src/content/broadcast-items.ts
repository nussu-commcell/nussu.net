// Text of every issue, from broadcasts/items.json. Server components only (it is about 500 KB).
import raw from "./broadcasts/items.json";

export type ItemSection = "nussu" | "recruitment" | "clubs" | "groups" | "nus";

export type BroadcastItem = {
  /** Anchor id, unique within the issue. */
  id: string;
  title: string;
  type: "recruitment" | "club event" | "partner or NUS event" | "committee initiative" | "NUSSU event" | "welfare" | "notice";
  /** Organiser as printed in the email. */
  org: string;
  sec: ItemSection;
  kind?: string;
  /** Our own page for the organiser. */
  entity?: { href: string; label: string };
  /** Our /work pages the item is about. */
  work?: { href: string; label: string }[];
  /** Issue code and anchor of the first appearance, when this item repeats an earlier one. */
  repeat?: string;
  repeatId?: string;
  /** ISO deadline for sign-ups and applications, when the text gives one. */
  deadline?: string;
  dates?: string;
  venue?: string;
  /** A string is a paragraph, a string[] is a bullet list. */
  body?: (string | string[])[];
  links?: { l: string; u: string }[];
};

const byCode = raw as unknown as Record<string, BroadcastItem[]>;

export const itemsFor = (code: string): BroadcastItem[] => byCode[code] ?? [];

export const SECTIONS: { key: ItemSection; name: string }[] = [
  { key: "nussu", name: "From NUSSU" },
  { key: "recruitment", name: "Recruitment" },
  { key: "clubs", name: "Clubs and halls" },
  { key: "groups", name: "Student groups" },
  { key: "nus", name: "NUS events" },
];
