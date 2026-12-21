# SDD ledger - plan: src/app/demo/property/IMPLEMENTATION-PLAN.md

Mode: DURING (session override). Dial: ENERGY 2 / RHYTHM 2 / MOTION 2.

Pre-flight shared interfaces:
- Task 1 produces source assertions. Task 2/3/4 consume them. Checked: tokens `--pp-accent`/`--pp-on-accent`, hero `pp-hero__overlay`, reveal attributes, and icon-only theme button names are consistent across tasks.
- Task 3 produces hero structure and reveal CSS. Task 4 consumes `[data-reveal]` and `data-visible`. Checked: observer must run after filter changes and skip already-visible nodes.
- Task 4 produces stagger delays. Task 5 consumes rendered motion and reduced-motion behavior. Checked: delays capped at 160ms and reduced motion bypasses all of it.

Pre-flight: no other shared interfaces.

Ruling: user explicitly directed work to `D:\Googlescrapping\main-site\src\app\demo\property` and forbade a new worktree or commit. Executing-plans setup defaults to an isolated workspace and frequent commits. User instruction wins. No worktree, no commit, no files outside the target folder. Cost: isolation comes from path discipline, not git.

Ruling: plan Task 3 Step 2 says overlay `rgba(12, 10, 9, 0.72)` while `DESIGN.md` says `rgba(28, 25, 23, 0.62)`. Spec is binding, so use the DESIGN value first. Cost: if white text contrast fails, strengthen the overlay and ledger the design amendment.

Ruling: plan says stagger five hero items and four cards with delays 0-160ms. If a filtered result has fewer than four cards, use each card's index capped at 160ms rather than inventing extra items. Cost: the last visible card may reveal slightly earlier than a fixed four-card choreography.

DURING finding: browser audit in light mode found two real contrast failures. `.pp-kicker` used `--pp-accent` #a16207 on warm paper #f7f3ec at 4.45:1, under the 4.5 small-text threshold. Hero note and caption used `--pp-on-ink-muted` at 3.80:1 over a simulated pure-white photo under the approved 0.62 overlay, also under 4.5.

Ruling: keep the approved `rgba(28, 25, 23, 0.62)` overlay so the full-bleed photo stays visible, and fix the text instead. Added `--pp-accent-text` (#9a5f06 light, #e3be72 dark) for small golden labels and `--pp-on-hero-muted` (#fafaf9 both themes) for the two small hero texts. Cost: the light golden label is slightly deeper than the primary brass accent, but the brand palette and hero photo treatment stay intact. Recheck both themes in the browser after the next build.

DURING finding: initial hero reveal count was 4/5 because the bottom caption sits below a 720px viewport and correctly waits for scroll. Not a defect. Verified it flips to 5/5 after scroll.

DURING finding: mobile tap-target scan found the brand link at 113x26, under the 44px target used by the header controls. Added inline-flex and min-height 44px to `.pp-brand` plus a source assertion. Cost: the header row grows slightly on small screens, but the 64px mobile header already has room.

DURING finding: a dark mobile audit exposed a third contrast failure. The hero lead drops to 16px on a 390px viewport, so the lenient large-text threshold no longer applies and `--pp-on-ink-muted` measured 3.46:1 over the simulated white photo. Applied `--pp-on-hero-muted` to `.pp-hero__lead` so every text element over the hero has at least 4.5:1 at any width. Cost: hero text now relies on size and weight rather than color for hierarchy. The approved 0.62 overlay stays untouched.

DURING finding: strict 24px/19px-bold WCAG threshold audit passed all four theme and viewport combinations, but desktop nav links were 22px tall. Added inline-flex and min-height 44px to `.pp-nav a`, which also lifts the WhatsApp nav link from 42px to 44px. A follow-up scan found `Lokasi` still 40px wide, so min-width 44px and centered alignment were added. Cost: slightly wider/taller desktop header row, already 72px. Final matrix reported tapSmall=0 in all four combinations.

Final verification: source assertion, lint, and build exited 0; `/demo/property` remained Static. Browser matrix on the final production build: 1440x900 and 390x844, light and dark, reported contrastFails=0, heroFails=0, tapSmall=0, reveals=11/11, waBad=0, overflow equal to viewport, and consoleMessages=0. Reduced motion reported 11/11 visible with no transform, 1e-05s transitions, and auto scroll behavior. Delivery Gate is recorded in `VERIFICATION.md`.
