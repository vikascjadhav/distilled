---
name: refresh
description: Check sources for selected documents, reconcile material developments, preserve useful history and update verification metadata only after real checks.
---

# refresh

Check sources for selected documents, reconcile material developments, preserve useful history and update verification metadata only after real checks.

Use `npm run find` and targeted reads. Use web search or fetch if available; otherwise mark claims unverified. Run `npm run validate` after changes. Ask the owner before creating any directory, cluster or segment. Never edit `structure.approved.yaml`. Propose structure without creating it.

End with:

```
Added:        - ...
Updated:      - ... (why it is material)
Relationships:- A → B (prerequisite|related)
Skipped:      - N previously covered / low-value items
Unverified:   - claims or references not checked
Structure proposals: - new folder/segment needed (nothing created; owner approval required, see 5.7)
```
