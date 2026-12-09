## Guides

Short, copy-paste guides built from what the listed sites do:

- [Write an llms.txt that is worth having](guides/llms-txt.md)
- [A JSON-LD business record assistants can use](guides/business-json-ld.md)
- [Tell agents how to book you](guides/bookable-actions.md)
- [Let AI crawlers in (or keep them out on purpose)](guides/ai-crawlers.md)

## Check your own site

Two ways:

```bash
# the same open-source checks this list uses
node scripts/collect.mjs yoursite.com
```

Or run a free [Fecto scan]({{scan}}): dozens of checks across crawlability, structured data and actions, with the first fixes written for you.

## How the checks work

- `scripts/collect.mjs` fetches four public URLs per site: `/`, `/llms.txt`, `/robots.txt` and `/sitemap.xml`, plus the homepage once more with a ClaudeBot user agent. Nothing else, no forms submitted, no logins.
- `scripts/run.mjs` runs every day from GitHub Actions: about 40 new sites from `data/candidates/`, plus a re-check of the 20 oldest entries. Listed sites also get a score from Fecto's public scanner.
- Raw results live in `data/sites.json`; per-industry numbers in `data/stats.json`.
- Excerpts are short and link back to the source. Each site's content belongs to its owner.

The bot identifies itself as `agent-ready-sites-bot`. If you run a site and want it removed, open an issue and it will be dropped and not re-checked.

## Add a site

Open a pull request that adds the domain to the right file in [`data/candidates/`](data/candidates), or open an issue with the URL. The bot checks it on its next run and lists it if it passes. Your own site is welcome.

## Maintained by

The team behind [Fecto]({{scan}}) (pay-for-results website fixes for search and AI assistants) and [Dashform](https://getaiform.com/?utm_source=github&utm_medium=awesome-agent-ready-sites) (forms and booking funnels that agents can fill and book). We built this list because we kept needing real examples ourselves.

Code: MIT. List text and guides: CC BY 4.0.
