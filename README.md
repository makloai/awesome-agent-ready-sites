# Awesome Agent-Ready Sites

Real websites that AI assistants can read, understand and act on, sorted by industry. Each entry shows the actual `llms.txt`, the JSON-LD business record and the booking or reservation path an agent can use, copied from the live site.

A bot re-checks the list every day, so entries come and go as sites change.

**Updated 2026-12-31 · 1185 sites checked · 422 listed**

People now ask ChatGPT, Claude, Gemini and Perplexity to find a dentist, a lawyer or a plumber, and more and more often to book one. The assistant can only recommend what it can read, and can only book what it can find a way to book. Most advice on this is abstract. This list is the concrete version: what the sites that get it right actually publish.

[Check your own site](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites) · [How the checks work](#how-the-checks-work) · [Add a site](#add-a-site) · [Guides](#guides)

## What counts as agent-ready

The bot looks for four signals any crawler can see:

1. **A business record.** JSON-LD on the homepage (`LocalBusiness`, `Dentist`, `LegalService`, `Restaurant`, `Organization`…) with at least four useful fields: name, address, phone, hours, area served, services, ratings.
2. **A way to act.** A Schema.org `potentialAction` (`ReserveAction`, `ScheduleAction`, `OrderAction`…) or a booking provider an agent can use (Zocdoc, OpenTable, Calendly, ServiceTitan…).
3. **An llms.txt.** A Markdown map of the site at `/llms.txt`. Optional, and no major engine has said it uses one, but it is a cheap, honest summary of what you do.
4. **AI crawlers allowed in.** No `Disallow: /` for GPTBot, ClaudeBot, PerplexityBot and friends in `robots.txt`, and the homepage answers a ClaudeBot request.

A site is listed when it lets AI crawlers in and shows at least two of the first three.


## The state of agent-readiness, by industry

| | Sites checked | Listed | llms.txt | …auto-generated | Business record | Declared action | Booking provider | Blocks an AI crawler |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| [Dental](industries/dental.md) | 137 | 35 | 30% | 50% | 75% | 3% | 13% | 22% |
| [Legal](industries/legal.md) | 76 | 26 | 43% | 52% | 84% | 1% | 6% | 13% |
| [Home services](industries/home-services.md) | 78 | 40 | 46% | 41% | 69% | 1% | 40% | 7% |
| [Health and wellness](industries/health-and-wellness.md) | 139 | 34 | 29% | 38% | 71% | 2% | 6% | 12% |
| [Restaurants and hospitality](industries/restaurants-and-hospitality.md) | 76 | 21 | 12% | 0% | 45% | 10% | 45% | 5% |
| [Agencies and consultants](industries/agencies-and-consultants.md) | 127 | 39 | 41% | 44% | 80% | 0% | 12% | 17% |
| [SaaS and developer tools](industries/saas-and-dev-tools.md) | 552 | 227 | 70% | 19% | 56% | 2% | 9% | 6% |
| **All** | 1185 | 422 | 51% | 27% | 64% | 2% | 13% | 10% |

These are the sites in [`data/candidates`](data/candidates), not a random sample. Dental and agency sites are mostly independent businesses in mid-size US cities; SaaS sites come largely from an llms.txt directory, so their llms.txt share runs high. *Auto-generated* is the share of llms.txt files signed by an SEO plugin (Rank Math, Yoast, AIOSEO) or still carrying a default summary.

## Local businesses doing it well

| Site | Industry | llms.txt | Business record | Declared action | Booking path |
|---|---|:-:|:-:|:-:|:-:|
| [Capital Dental](industries/dental.md#capital-dental) | Dental | ✅ | ✅ | ✅ | Flex Dental |
| [Chaval](industries/restaurants-and-hospitality.md#chaval) | Restaurants and hospitality | ✅ | ✅ | ✅ | Resy |
| [Automatic Climate](industries/home-services.md#automatic-climate) | Home services | ✅ | ✅ | — | ServiceTitan |
| [MSP Plumbing Heating Air](industries/home-services.md#msp-plumbing-heating-air) | Home services | ✅ | ✅ | — | ServiceTitan |
| [Sky Heating, AC, Plumbing & Electrical](industries/home-services.md#sky-heating-ac-plumbing--electrical) | Home services | ✅ | ✅ | — | ServiceTitan |
| [Horizon](industries/home-services.md#horizon) | Home services | ✅ | ✅ | — | ServiceTitan |
| [Parkway Dental](industries/dental.md#parkway-dental) | Dental | ✅ | ✅ | — | NexHealth |
| [Sheyenne Dental](industries/dental.md#sheyenne-dental) | Dental | ✅ | ✅ | ✅ | — |
| [Bowers & Oki Family Dentistry](industries/dental.md#bowers--oki-family-dentistry) | Dental | ✅ | ✅ | — | Flex Dental |
| [The Porter Hotel](industries/restaurants-and-hospitality.md#the-porter-hotel) | Restaurants and hospitality | ✅ | ✅ | ✅ | — |
| [Lindgren Dental](industries/dental.md#lindgren-dental) | Dental | ✅ | ✅ | — | Flex Dental |
| [7 Gold Agency](industries/agencies-and-consultants.md#7-gold-agency) | Agencies and consultants | ✅ | ✅ | — | Calendly |

## Newly listed

- [Pittsburgh Web Designs, LLC](industries/agencies-and-consultants.md#pittsburgh-web-designs-llc) · Agencies and consultants · 2026-12-31
- [Webrecorder](industries/saas-and-dev-tools.md#webrecorder) · SaaS and developer tools · 2026-12-29
- [Clay](industries/saas-and-dev-tools.md#clay) · SaaS and developer tools · 2026-12-24
- [Wilson Ratledge, PLLC](industries/legal.md#wilson-ratledge-pllc) · Legal · 2026-12-20
- [WamsleyLaw](industries/legal.md#wamsleylaw) · Legal · 2026-12-20
- [Santacafe](industries/restaurants-and-hospitality.md#santacafe) · Restaurants and hospitality · 2026-12-20
- [Madison](industries/home-services.md#madison) · Home services · 2026-12-20
- [Soderlin Plumbing, Heating & Air Conditioning](industries/home-services.md#soderlin-plumbing-heating--air-conditioning) · Home services · 2026-12-20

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

Or run a free [Fecto scan](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites): dozens of checks across crawlability, structured data and actions, with the first fixes written for you.

## How the checks work

- `scripts/collect.mjs` fetches four public URLs per site: `/`, `/llms.txt`, `/robots.txt` and `/sitemap.xml`, plus the homepage once more with a ClaudeBot user agent. Nothing else, no forms submitted, no logins.
- `scripts/run.mjs` runs every day from GitHub Actions: about 40 new sites from `data/candidates/`, plus a re-check of the 20 oldest entries. Listed sites also get a score from Fecto's public scanner.
- Raw results live in `data/sites.json`; per-industry numbers in `data/stats.json`.
- Excerpts are short and link back to the source. Each site's content belongs to its owner.

The bot identifies itself as `agent-ready-sites-bot`. If you run a site and want it removed, open an issue and it will be dropped and not re-checked.

## Add a site

Open a pull request that adds the domain to the right file in [`data/candidates/`](data/candidates), or open an issue with the URL. The bot checks it on its next run and lists it if it passes. Your own site is welcome.

## Maintained by

The team behind [Fecto](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites) (pay-for-results website fixes for search and AI assistants) and [Dashform](https://getaiform.com/?utm_source=github&utm_medium=awesome-agent-ready-sites) (forms and booking funnels that agents can fill and book). We built this list because we kept needing real examples ourselves.

Code: MIT. List text and guides: CC BY 4.0.
