# HANDOFF_UI

**Status:** Active · **Updated:** 2026-12-01  
**Pick-up:** `.work.ui/plans/NEXT_UI.md`

## State

Landing ships scan/remediate + Manager tour + stress-test pilot + contact intake. Customer logo stays the existing mask. Whole-tree close committed the site on 2026-11-29.

## Latest action (@ui-accessibility-audit)
**Date:** 2026-12-01  
**Mode:** milestone — landing  
**Verdict:** pass (A1+A2 remediated)  
**Report:** `.work.ui/reports/20261201-a11y-landing.md`  
**Fixed:** A1 focus ring on skip/contact (`globals.css`); A2 expand `aria-label` + noreferrer (`WorkspaceTour.tsx`, `messages.ts`)  
**Open info:** A3 token-contrast script naming / optional jest-axe  
**Waivers:** none  
**Next recommended:** `@session-control commit` if these a11y fixes should ship

## Latest action (@ui-director)

**Date:** 2026-11-22  
**Request:** "the landing page looks dull, plain, ugly, make the landing page look amazing, grab the best references that can apply to this product, and make it a serial seller"  
**Classified bucket:** `concept` + `reference` (generic look → conversion redesign on the approved direction)  
**Executed:**
1. Reused the approved direction `clearbison-security-saas` (Aikido 40 / Tenable 30 / Wiz 20 / Intruder 10). No new scans needed.
2. Rebuilt the landing: an animated scan console in the hero, a facts strip, a coverage marquee, a noise-vs-signal comparison, a product bento (report + diff, local passes, DNS ownership gate, model trail), a timeline, options with a featured animated border and included/your-part/not-included rows, trust grid + quote letter, FAQ, and a founding+contact close. Also a mobile sticky CTA.
3. New components: `ScanConsole`, `PageEffects` (scroll reveal + spotlight, off under reduced motion), `Icon`. EN/ES copy updated in `messages.ts`.
4. Verified: `tsc --noEmit` exit 0; headless screenshots at 1440 and 390 px.
**Deviation from canon:** radius 2px → 6/14px (softer cards). Revert `--radius`/`--radius-lg` if sharp edges are preferred.
**Blockers:** none  
**Next recommended:** `@ui-accessibility-audit milestone - landing`

## Cross-framework action (@x-director)
**Date:** 2026-11-29
**Request:** "verify all uncommitted changes, apply any adjustments that you find necessary"
**Frameworks involved:** .ai, .ai.ui
**Classified framework bucket(s):** cross-framework
**Routing confidence:** high
**Preflight (frameworks installed):** .ai yes | .ai.ui yes | .ai.biz yes | .ai.soc yes | .ai.cto yes | .ai.flutter yes | .ai.mlt yes
**Executed:**
1. @ai-director - "verify all uncommitted changes, apply any adjustments that you find necessary" → typecheck exit 0; customer logo left unchanged
2. @ui-director - "verify the uncommitted landing page and apply any visual or accessibility adjustments that you find necessary" → tour, contact option, and Spanish switch checked in the browser
**User correction:** none
**Coordination notes:** Customer logo was put back to the existing mask and is not to be restyled. Screenshot-tour buttons at the ends are `disabled`.
**Blockers:** none on the page. Commit still waits on `whole-tree`.
**Next recommended:** @ui-accessibility-audit milestone - landing

## Design canon

- Dark metal; steel/indigo
- No public prices; no logo walls; no borrowed TV badge
- Proof is our own photography plus the report
