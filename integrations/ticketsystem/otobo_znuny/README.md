# OTOBO and Znuny packages

Install in this order:

1. REST-API (downloaded, not built here)
2. `studio-classification-display`
3. `studio-human-review`
4. `studio-admin-configuration`

Each package ships `<Name>-OTOBO.sopm` and `<Name>-Znuny.sopm`.

Classification display draws the Ticket Zoom card for queue and priority.
Human review accepts, chooses, keeps, or resets a suggestion. A move without
destination permission stays refused.

Admin configuration stores the extra Queue and Priority AI description,
shows the AI section with Queue and Priority tiles, and edits both agents
against Studio `/v1`. A missing Studio URL or token fails on the admin screen.

The REST catalog returns a written AI description when one exists. A queue
with no AI description still returns the native comment.
