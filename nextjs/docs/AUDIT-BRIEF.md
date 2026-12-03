# Parity audit brief (round 2)

Edward reviewed the live rebuild and said it does not look the same: the home hero differed, and
"the mobile and tablet adaptiveness is all fucked", and "everything, all the cool effects and
animations, needs to be the same". Round 1 only checked 1440/1000/390 and page heights, and some
builders "fixed" things on purpose. Round 2 rule: **identical to Framer, at every width, every
effect.** No improvements, no simplifications, no "close enough" springs. Only keep a deliberate
change if it is in the list in `nextjs/README.md` ("Intended differences") AND does not change how
the page looks or moves; anything else that differs gets reverted to Framer's behaviour.
(Already reverted: the home headline difference blend.)

Read `docs/BUILD-BRIEF.md` for conventions, references and ownership. Then for each route you own:

1. `node qa/side.mjs <path>` (widths 390,430,768,1000,1024,1280,1366,1440). Look at EVERY
   `qa/out/side/<slug>-<w>-NN.jpg` (live left, ours right) with the Read tool. List every
   difference: layout, wrap, size, spacing, colour, blend, z-order, images, what is visible or hidden,
   nav and footer state, sticky behaviour, scroll-driven positions. Frames are taken after the same
   smooth scroll, so scroll effects line up; ticker/timed loops may differ only in phase.
2. Animations: compare by hand in Playwright, live vs ours, at a desktop and a phone width: appear
   effects (delay, duration, easing/spring, distance, opacity), hover and press states, scroll-linked
   transforms, sticky/pinned sections, tickers (speed, direction, gap), carousels, accordions, the
   menu open/close, cursor changes. Read the exact values in the Framer source (qa/framer-src,
   prettify with `npx prettier --parser babel` into /tmp) and the appear JSON in qa/framer/<route>.html
   (`data-framer-appear-id` + the `<script type="framer/appear">` / `__framer__` props). Port exact
   values: springs as springs (`{type:"spring", stiffness, damping, mass}` or bounce/duration), not
   CSS transitions.
3. Breakpoints: Framer switches variants at 1440 / 1280 / 810 (desktop/laptop/tablet/phone), with
   per-page exceptions in its CSS. Check just below and above each: 809/810, 1279/1280, 1439/1440.
4. Fix every difference in your owned files. Re-run side.mjs until the frames are indistinguishable
   at all widths (except ticker phase and live photo rotations).
5. `npm run typecheck`, `npm run lint`. Do not commit.

Report: the differences you found (short list), what you fixed, anything you could not match and why.
The dev server is http://localhost:3400 (shared; do not start another). Ignore Framer's own
"Made in Framer" badge and the round dark edit button on the right edge of the live page.
