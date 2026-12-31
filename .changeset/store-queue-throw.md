---
'svelte': patch
---

fix: clear the store subscriber queue when a subscriber throws so later updates still notify
