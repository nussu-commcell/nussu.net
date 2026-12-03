// Generates src/content/broadcasts/{meta,items}.json from the parsed weekly emails.
// Run by hand: node scripts/import-broadcasts.mjs   (output is committed)
// Inputs: docs/research/broadcasts.json, docs/research/broadcast-blog-map.csv, public/broadcasts/<code>.jpg
//
// What it does to the text: removes emoji, replaces em and en dashes, joins the emails' hard-wrapped lines into
// paragraphs and lists, removes students' personal Telegram handles, @handles that are not organisation accounts,
// student (u.nus.edu) emails and phone numbers, and marks repeats of an earlier item.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = JSON.parse(fs.readFileSync(path.join(root, "docs/research/broadcasts.json"), "utf8"));
const outDir = path.join(root, "src/content/broadcasts");
fs.mkdirSync(outDir, { recursive: true });

// ---------- CSV (the map of slugs, titles and index recommendations)
function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...rest] = rows;
  return rest.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
const map = new Map(parseCsv(fs.readFileSync(path.join(root, "docs/research/broadcast-blog-map.csv"), "utf8")).map((r) => [r.code, r]));

// ---------- text helpers
const EMOJI = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}\u{1F3FB}-\u{1F3FF}\u{1F1E6}-\u{1F1FF}\u{2B50}\u{2728}→➜➡⇒►▶•·●▪◦✦❖]/gu;
const BULLET_START = /^\s*(?:[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{20E3}•·●▪◦✦❖*+►▶➡→-]|\d{1,2}[.)]\s)/u;
const LABEL_START = /^\s*[A-Z][\w &'/()+-]{1,28}:\s*\S/;
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const MON_RE = "(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)";
const DASH_RE = new RegExp("\\s*[" + String.fromCharCode(0x2013, 0x2014) + "]\\s*", "g");

function dashes(s) {
  return s
    .replace(DASH_RE, (m, off, str) => {
      const before = str.slice(Math.max(0, off - 12), off);
      const after = str.slice(off + m.length, off + m.length + 12);
      const range = /(\d|[ap]m|jan\w*|feb\w*|mar\w*|apr\w*|jun\w*|jul\w*|aug\w*|sep\w*|oct\w*|nov\w*|dec\w*)$/i.test(before) && /^(\d|[A-Z][a-z]+ \d)/.test(after);
      return range ? " to " : ", ";
    })
    .replace(/,\s*,/g, ",");
}

const ORG_TME = new Set(["nussubizcom", "nussutheridge", "nussuwelfare", "nusnvac", "dscnus", "nusshirts", "nustoreit", "nussnowsociety", "nussuspecialprojects", "nhsrecruitment2025", "nushappenings"]);
const personalTme = new Set();
for (const issue of src.issues) {
  for (const it of issue.items) {
    const hs = [...it.text.matchAll(/t\.me\/([\w_]+)/gi), ...it.links.map((l) => l.url.match(/t\.me\/([\w_]+)/i)).filter(Boolean)];
    for (const m of hs) if (!ORG_TME.has(m[1].toLowerCase())) personalTme.add(m[1].toLowerCase());
  }
}
const ORG_AT = /(nus|csc|project|dream|unicon|sunnus|camp|fop|fest|club|society|official|academy|yepdad|kiwisandcakes|mechcamp|groundzero|resonance|bndance)/i;
const keepHandle = (h) => {
  const k = h.toLowerCase().replace(/\.+$/, "");
  return !personalTme.has(k) && ORG_AT.test(k);
};

const CONTACT_LABEL = /^(contact|telegram|tele|reach out( to)?|dm|pm|message|questions?|enquiries|for (any )?(questions|queries|enquiries)|you can (contact|reach|dm)|any (questions|queries),?( you can| feel free to)? ?(contact|dm|reach|ask)?|contact us( at)?|feel free to (contact|dm|reach out)|poc|pocs|point of contact|queries)[\s:,.\-/&]*(or|and)?[\s:,.\-]*$/i;

function scrub(raw) {
  // returns { text, removed } for one line
  let removed = false;
  let t = raw;
  t = t.replace(/(?:https?:\/\/)?(?:www\.)?t\.me\/([\w_]+)(?:\/\d+)?/gi, (m, h) => {
    if (ORG_TME.has(h.toLowerCase())) return m;
    removed = true;
    return "";
  });
  t = t.replace(/(^|[^\w.@/])@([\w][\w.]*)/g, (m, pre, h) => {
    if (keepHandle(h)) return m;
    removed = true;
    return pre;
  });
  t = t.replace(/[\w.+-]+@u\.nus\.edu(?:\.sg)?/gi, () => { removed = true; return ""; });
  t = t.replace(/(?:\+65[\s-]?)?(?<!\d)[689]\d{3}[\s-]?\d{4}(?!\d)/g, () => { removed = true; return ""; });
  if (removed) {
    t = t
      .replace(/\b(?:or|and|\/|&|,)\s*(?=[.,;:!?)]|$)/gi, "")
      .replace(/(?:^|\s)(?:on|via|at|through|dm|pm|tele(?:gram)?)\s*(?=[.,;:!?)]|$)/gi, " ")
      .replace(/\(\s*\)/g, "")
      .replace(/\s+([,.;:!?])/g, "$1")
      .replace(/([,;:])\s*(?=[.,;:!?])/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }
  return { text: t, removed };
}

function cleanInline(s) {
  return dashes(s.replace(EMOJI, " ")).replace(/\s{2,}/g, " ").replace(/\s+([,.;:!?])/g, "$1").trim();
}

function cleanTitle(raw) {
  let t = raw.trim();
  const opens = (t.match(/\[/g) ?? []).length, closes = (t.match(/\]/g) ?? []).length;
  if (opens === 1 && closes === 1 && t.startsWith("[") && t.endsWith("]")) t = t.slice(1, -1);
  else if (opens === 0 && closes === 1) t = t.replace(/\]\s*/, ": ");
  else t = t.replace(/\[([^\]]*)\]\s*/, "$1: ");
  return cleanInline(t.replace(/[\[\]]/g, "")).replace(/:\s*:/g, ":").replace(/[:,]$/, "");
}

/** Raw item text to blocks: a string is a paragraph, a string[] is a bullet list. */
function toBlocks(raw) {
  const blocks = [];
  for (const chunk of raw.replace(/\r/g, "").split(/\n\s*\n/)) {
    const entries = [];
    const lines = chunk.split("\n").filter((l) => l.trim());
    for (const line of lines) {
      const starts = BULLET_START.test(line) || LABEL_START.test(line);
      const { text, removed } = scrub(line);
      const clean = cleanInline(text.replace(/^\s*(?:[-*+•·●▪◦]|\d{1,2}[.)])\s+/, ""));
      if (!clean || /^[\p{P}\s]*$/u.test(clean)) continue;
      if (removed && (CONTACT_LABEL.test(clean) || (clean.split(/\s+/).length <= 3 && /[:,]$/.test(clean)))) continue;
      if (starts || !entries.length) entries.push(clean);
      else entries[entries.length - 1] += " " + clean;
    }
    if (!entries.length) continue;
    const marked = lines.filter((l) => BULLET_START.test(l) || LABEL_START.test(l)).length;
    if (entries.length > 1 && marked >= 2) {
      const firstMarked = BULLET_START.test(lines[0]) || LABEL_START.test(lines[0]);
      if (!firstMarked && entries.length > 2) { blocks.push(entries[0]); blocks.push(entries.slice(1)); }
      else blocks.push(entries);
    } else blocks.push(entries.join(" "));
  }
  return blocks;
}

// ---------- dates
const pad = (n) => String(n).padStart(2, "0");
function parseDates(s, issueISO) {
  const out = [];
  const issue = new Date(issueISO + "T00:00:00Z");
  const push = (d, mon, y) => {
    const m = MONTHS.findIndex((x) => x.startsWith(mon.slice(0, 3).toLowerCase()));
    if (m < 0) return;
    const year = y ? Number(y) : issue.getUTCFullYear();
    let date = new Date(Date.UTC(year, m, Number(d)));
    if (!y && date < new Date(issue.getTime() - 45 * 864e5)) date = new Date(Date.UTC(year + 1, m, Number(d)));
    if (date.getUTCMonth() !== m) return;
    out.push(`${date.getUTCFullYear()}-${pad(m + 1)}-${pad(Number(d))}`);
  };
  for (const m of s.matchAll(new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?${MON_RE}\\b\\.?(?:,?\\s*(20\\d{2}))?`, "gi"))) push(m[1], m[2], m[3]);
  for (const m of s.matchAll(new RegExp(`\\b${MON_RE}\\b\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:,?\\s*(20\\d{2}))?`, "gi"))) push(m[2], m[1], m[3]);
  return out;
}
function findDeadline(text, issueISO) {
  const D = `(?:\\d{1,2}(?:st|nd|rd|th)?\\s+(?:of\\s+)?${MON_RE}\\b\\.?(?:,?\\s*20\\d{2})?|${MON_RE}\\b\\.?\\s+\\d{1,2}(?:st|nd|rd|th)?\\b(?:,?\\s*20\\d{2})?)`;
  const re = new RegExp(`(?:clos(?:e|es|ing|ed)?|deadline|due|apply by|sign[- ]?ups?(?: close| by| until)?|applications? (?:close|by|until)|by|until|till)\\s*(?:on|at|is|:|-)?\\s*(?:\\d{1,2}(?::\\d{2})?\\s*[ap]m,?\\s*(?:on\\s+)?)?(${D})`, "gi");
  let last = null;
  for (const m of text.matchAll(re)) last = m[1];
  if (!last) return null;
  return parseDates(last, issueISO)[0] ?? null;
}

// ---------- classification
const ENTITY = [
  [/community service club|\bCSC\b/i, "/clubs/community-service", "Community Service Club"],
  [/sports club/i, "/clubs/sports", "Sports Club"],
  [/cultural activities club/i, "/clubs/cultural-activities", "Cultural Activities Club"],
  [/political association/i, "/clubs/political-association", "Political Association"],
  [/\bFASS Club|arts (?:&|and) social sciences club/i, "/clubs/arts-and-social-sciences", "Arts and Social Sciences Club"],
  [/business club/i, "/clubs/business", "Business Club"],
  [/computing club/i, "/clubs/computing", "Computing Club"],
  [/science club/i, "/clubs/science", "Science Club"],
  [/medicine (?:&|and) nursing club/i, "/clubs/medicine-and-nursing", "Medicine and Nursing Club"],
  [/\bCDE Club|design (?:&|and) engineering club/i, "/clubs/design-and-engineering", "Design and Engineering Club"],
  [/king edward vii|\bKEVII\b/i, "/halls/king-edward-vii", "King Edward VII Hall"],
  [/raffles hall/i, "/halls/raffles", "Raffles Hall"],
  [/temasek hall/i, "/halls/temasek", "Temasek Hall"],
  [/eusoff hall/i, "/halls/eusoff", "Eusoff Hall"],
  [/kent ridge hall/i, "/halls/kent-ridge", "Kent Ridge Hall"],
  [/sheares hall/i, "/halls/sheares", "Sheares Hall"],
  [/tembusu college/i, "/colleges/tembusu", "Tembusu College"],
  [/\bRC4\b|residential college 4/i, "/colleges/rc4", "Residential College 4"],
  [/\bCAPT\b|alice (?:&|and) peter tan/i, "/colleges/capt", "College of Alice & Peter Tan"],
  [/ridge view/i, "/colleges/rvrc", "Ridge View Residential College"],
];
const BODY_ENTITY = {
  BizCom: ["/committees/bizcom", "NUSSU Business Committee"],
  "The Ridge": ["/committees/the-ridge", "NUSSU The Ridge"],
  "Student Welfare": ["/committees/student-welfare", "NUSSU Student Welfare"],
  "Student Life": ["/committees/student-life", "NUSSU Student Life"],
};
const WORK = [
  [/rag\s*(?:&|and)\s*flag|\bRAG Day\b|\bflag day/i, "/work/rag-flag", "RAG & Flag"],
  [/union camp/i, "/work/union-camp", "Union Camp"],
  [/student life fair|\bSLF\b/i, "/work/student-life-fair", "Student Life Fair"],
  [/supernova/i, "/work/supernova", "Supernova"],
  [/exam welfare pack|\bEWP\b/i, "/work/exam-welfare-pack", "Exam Welfare Pack"],
  [/freshman welfare gift/i, "/work/freshman-welfare-gift", "Freshman Welfare Gift"],
];

const ROLE_WORDS = /recruit|apply|application|director|committee|\bOC\b|\bIC\b|member|join (?:our|the|us)|looking for|opening|position|\broles?\b|volunteer|audition|sign.?ups?|crew|team/i;
function sectionOf(it) {
  if (it.type === "recruitment" && (ROLE_WORDS.test(it.title) || ROLE_WORDS.test(it.text))) return "recruitment";
  if (it.organiser_kind === "NUSSU body") return "nussu";
  if (it.organiser_kind === "constituent club" || it.organiser_kind === "hall or college") return "clubs";
  if (it.organiser_kind === "NUS office" || it.type === "partner or NUS event") return "nus";
  return "groups";
}

// ---------- links
const FOOTER_LINK = /^https?:\/\/(?:www\.)?(?:nussu\.org\.sg\/?$|go\.nussu\.org\.sg\/PubsRequest|nussu\.net\/?$|instagram\.com\/mynussu\/?$|linkedin\.com\/company\/nussu\/?$|facebook\.com\/nussu)/i;
const LABEL_FALLBACK = (url) => (/instagram\.com/.test(url) ? "Instagram" : /facebook\.com/.test(url) ? "Facebook" : /linkedin\.com/.test(url) ? "LinkedIn" : "More information");
function cleanLinks(links) {
  const seen = new Set();
  const out = [];
  for (const l of links) {
    const url = l.url.trim();
    const tm = url.match(/t\.me\/([\w_]+)/i);
    if (tm && !ORG_TME.has(tm[1].toLowerCase())) continue;
    if (/^mailto:/i.test(url) && /@u\.nus\.edu/i.test(url)) continue;
    if (!/^(https?:|mailto:)/i.test(url)) continue;
    if (seen.has(url)) continue;
    if (!l.label.trim()) continue; // unlabelled links are image links that belong to a neighbouring item
    if (FOOTER_LINK.test(url)) continue;
    let label = cleanInline(l.label.replace(/@[\w.]+/g, " ")).replace(/[→>]+$/g, "").trim();
    if (!label || label.length > 44 || /^https?:/i.test(label)) label = LABEL_FALLBACK(url);
    seen.add(url);
    out.push({ l: label, u: url });
  }
  return out;
}

// ---------- items
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const tokens = (s) => new Set(norm(s).split(" ").filter((w) => w.length > 2));
const jaccard = (a, b) => {
  let i = 0;
  for (const x of a) if (b.has(x)) i++;
  return i / (a.size + b.size - i || 1);
};
const longDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1][0].toUpperCase()}${MONTHS[m - 1].slice(1)} ${y}`;
};
const slugify = (s) => norm(s).replace(/ /g, "-").slice(0, 48).replace(/-$/, "") || "item";

const issues = [...src.issues].sort((a, b) => a.date.localeCompare(b.date));
const seenItems = []; // { key, tok, org, code, id }
const meta = [];
const itemsByCode = {};
let uniqueCount = 0;
let personalLeft = 0;

for (const issue of issues) {
  const row = map.get(issue.code);
  if (!row) throw new Error("no csv row for " + issue.code);
  const usedIds = new Set();
  const items = [];
  const rawLabel = row.week_label || issue.label; // the CSV also derives labels from the date for 2026 issues
  const label = rawLabel ? rawLabel.replace(/^EXAM WEEK/, "Exam Week") : undefined;
  for (const it of issue.items) {
    const title = cleanTitle(it.title);
    if (!title) continue;
    const orgRaw = cleanInline(scrub(it.organiser || "").text);
    const key = norm(title);
    const tok = tokens(title + " " + it.text);
    let rep = seenItems.find((s) => s.key === key && s.org === norm(orgRaw));
    if (!rep) rep = seenItems.slice(-260).reverse().find((s) => s.org === norm(orgRaw) && jaccard(s.tok, tok) >= 0.72);
    let id = slugify(title);
    for (let n = 2; usedIds.has(id); n++) id = `${slugify(title)}-${n}`;
    usedIds.add(id);

    const kind = it.organiser_kind;
    const entityMatch = ENTITY.find(([re]) => re.test(orgRaw));
    const bodyEntity = it.nussu_body ? BODY_ENTITY[it.nussu_body] : null;
    const entity = entityMatch ? { href: entityMatch[1], label: entityMatch[2] } : bodyEntity ? { href: bodyEntity[0], label: bodyEntity[1] } : undefined;
    const probe = `${title} ${orgRaw} ${it.text.slice(0, 220)}`;
    const work = WORK.filter(([re]) => re.test(probe)).map(([, href, l]) => ({ href, label: l }));

    const venueScrub = it.venue ? scrub(it.venue) : null;
    const venueRaw = venueScrub && !venueScrub.removed ? cleanInline(venueScrub.text).replace(/[!.]+$/, "") : "";
    const balanced = (venueRaw.match(/\(/g) ?? []).length === (venueRaw.match(/\)/g) ?? []).length;
    const venue = venueRaw && balanced && venueRaw.length <= 70 && !/[@/]/.test(venueRaw) && !/^[a-z0-9_.]+$/.test(venueRaw) && /^[A-Z0-9]/.test(venueRaw) && !/[:]$/.test(venueRaw) ? venueRaw : undefined;

    const item = { id, title, type: it.type, org: orgRaw, sec: sectionOf(it) };
    if (entity) item.entity = entity;
    const w = work.filter((x) => !entity || x.href !== entity.href).slice(0, 2);
    if (w.length) item.work = w;
    if (kind) item.kind = kind;

    if (rep) {
      item.repeat = rep.code;
      item.repeatId = rep.id;
    } else {
      uniqueCount++;
      const blocks = toBlocks(it.text);
      const body = blocks.map((b) => (Array.isArray(b) ? b.join(" ") : b)).join(" ");
      const dl = it.type === "recruitment" || /recruit|apply|application|sign.?up|register|registration/i.test(title) ? findDeadline(`${title}. ${body}`, issue.date) : null;
      if (dl) item.deadline = dl;
      if (it.type !== "recruitment") {
        const ds = [...new Set(it.dates.map((d) => cleanInline(d)).filter((d) => d && d.length <= 24))].slice(0, 3);
        if (ds.length) item.dates = ds.join(", ");
      }
      if (venue) item.venue = venue;
      item.body = blocks;
      const links = cleanLinks(it.links).filter((l) => !body.includes(l.u));
      if (links.length) item.links = links;
      seenItems.push({ key, tok, org: norm(orgRaw), code: issue.code, id });
    }
    const dump = JSON.stringify(item);
    if (/t\.me\/(?!nussu|nusnvac|dscnus|nusshirts|nustoreit|nussnow|nhsrecruit|nushapp)/i.test(dump) || /@u\.nus\.edu/i.test(dump)) personalLeft++;
    items.push(item);
  }
  const fresh = items.filter((i) => !i.repeat);
  const titles = fresh.slice(0, 6).map((i) => i.title);
  const lead = `Events and notices for the week of ${longDate(issue.date)}: `;
  let desc = "";
  for (let n = Math.min(3, titles.length); n >= 1; n--) {
    desc = lead + titles.slice(0, n).join("; ") + ".";
    if (desc.length <= 158) break;
  }
  if (desc.length > 158) desc = (lead + titles[0]).slice(0, 154).replace(/\s+\S*$/, "") + "...";
  const banner = fs.existsSync(path.join(root, "public/broadcasts", `${issue.code}.jpg`));
  meta.push({
    code: issue.code,
    date: issue.date,
    ...(label ? { label } : {}),
    slug: row.proposed_slug,
    legacy: issue.url,
    index: row.index_rec === "index",
    legacySlug: row.keeps_existing_slug === "yes",
    count: items.length,
    fresh: fresh.length,
    nussu: items.filter((i) => i.kind === "NUSSU body").length,
    banner,
    topics: titles.slice(0, 3),
    description: desc,
  });
  itemsByCode[issue.code] = items;
}

meta.sort((a, b) => b.date.localeCompare(a.date));
fs.writeFileSync(path.join(outDir, "meta.json"), JSON.stringify(meta, null, 1) + "\n");
fs.writeFileSync(path.join(outDir, "items.json"), JSON.stringify(itemsByCode) + "\n");
console.log(`issues ${meta.length}, items ${Object.values(itemsByCode).flat().length}, unique ${uniqueCount}, personal leaks ${personalLeft}, personal handles known ${personalTme.size}`);
