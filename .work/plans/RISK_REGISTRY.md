# RISK_REGISTRY - planning registry

**Updated:** YYYY-MM-DD · **Maintained by:** plan-foundation / plan-master

Status: **Open** | **Mitigated** | **Accepted** | **Closed**

| ID | Risk | Category | Likelihood | Impact | Mitigation | Status | Owner |
|----|------|----------|------------|--------|------------|--------|-------|
| R1 | Scope creep before foundation complete | process | M | M | plan-foundation gates; no broad coding until implementation-ready | Open | eng |
| R2 | Agent marks gate pass without evidence | process / agent | M | M | `.cursorrules` Completion Gate; code-verify | Mitigated | eng |
| R3 | Secrets committed to git | security | L | H | `.cursorrules` secrets scan; pre-commit | Open | eng |
| R4 | HeraldFox down or slow | news | M | M | Page reads the local cache. Failed refresh keeps the last file. | Open | eng |

## Review log

| Date | Reviewer | Action |
|------|----------|--------|
| YYYY-MM-DD | bootstrap | Initial template |
