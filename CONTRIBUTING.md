# Contributing

- **Add a site:** add its domain (no `https://`) on a new line in the right file under `data/candidates/`, or open an issue with the URL. The bot checks it on the next daily run. It is listed only if it passes the checks in the README.
- **New industry:** add `data/candidates/<slug>.txt` and an entry in `INDUSTRIES` in `scripts/render.mjs`.
- **Remove a site:** open an issue. It will be deleted from the candidates and from `data/sites.json`.
- **Change a check:** `scripts/collect.mjs` holds every check. Keep it dependency-free and limited to public URLs.

Run locally with Node 22:

```bash
node scripts/collect.mjs example.com          # one site, raw JSON
node scripts/run.mjs --new 10 --no-fecto      # a small run without scores
```
