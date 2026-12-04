# ASSUMPTIONS - planning registry

**Updated:** YYYY-MM-DD · **Maintained by:** plan-foundation / plan-master

Label every entry: **Confirmed** | **Inference** | **Unverified** | **Rejected**

| ID | Assumption | Label | Source | Notes |
|----|------------|-------|--------|-------|
| A1 | ClearBison is the public site for authorized scans, agreed fixes, and the stress-test pilot | Confirmed | `README.md:L3`, `frontend/src/i18n/messages.ts:L105` | 2026-12-04 |
| A3 | The News page uses the existing client locale switch for English and Spanish | Inference | `frontend/src/i18n/LocaleProvider.tsx` | Session goal did not name a new locale scheme |
| A2 | Dev workflow follows `.cursorrules` (Docker or documented local CI) | Confirmed | `.cursorrules` | |

## Rejected

| ID | Assumption | Reason |
|----|------------|--------|
| - | (none) | |

## Review log

| Date | Reviewer | Action |
|------|----------|--------|
| YYYY-MM-DD | bootstrap | Initial template |
