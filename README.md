# Awesome Agent-Ready Sites

Real websites that AI assistants can read, understand and act on, sorted by industry. Each entry shows the actual `llms.txt`, the JSON-LD business record and the booking or reservation path an agent can use, copied from the live site.

A bot re-checks the list every day, so entries come and go as sites change.

**Updated 2026-12-11 · 1041 sites checked · 367 listed**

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
| [Dental](industries/dental.md) | 137 | 37 | 33% | 47% | 80% | 4% | 14% | 17% |
| [Legal](industries/legal.md) | 28 | 8 | 48% | 30% | 81% | 0% | 5% | 5% |
| [Home services](industries/home-services.md) | 30 | 12 | 48% | 0% | 65% | 0% | 22% | 0% |
| [Health and wellness](industries/health-and-wellness.md) | 139 | 36 | 33% | 39% | 70% | 2% | 6% | 10% |
| [Restaurants and hospitality](industries/restaurants-and-hospitality.md) | 28 | 2 | 13% | 0% | 19% | 0% | 31% | 13% |
| [Agencies and consultants](industries/agencies-and-consultants.md) | 127 | 45 | 46% | 48% | 83% | 0% | 15% | 16% |
| [SaaS and developer tools](industries/saas-and-dev-tools.md) | 552 | 227 | 71% | 19% | 56% | 2% | 8% | 6% |
| **All** | 1041 | 367 | 56% | 26% | 64% | 2% | 10% | 9% |

These are the sites in [`data/candidates`](data/candidates), not a random sample. Dental and agency sites are mostly independent businesses in mid-size US cities; SaaS sites come largely from an llms.txt directory, so their llms.txt share runs high. *Auto-generated* is the share of llms.txt files signed by an SEO plugin (Rank Math, Yoast, AIOSEO) or still carrying a default summary.

## Local businesses doing it well

| Site | Industry | llms.txt | Business record | Declared action | Booking path |
|---|---|:-:|:-:|:-:|:-:|
| [Capital Dental](industries/dental.md#capital-dental) | Dental | ✅ | ✅ | ✅ | Flex Dental |
| [Horizon](industries/home-services.md#horizon) | Home services | ✅ | ✅ | — | ServiceTitan |
| [Parkway Dental](industries/dental.md#parkway-dental) | Dental | ✅ | ✅ | — | NexHealth |
| [Bowers & Oki Family Dentistry](industries/dental.md#bowers--oki-family-dentistry) | Dental | ✅ | ✅ | — | Flex Dental |
| [Lindgren Dental](industries/dental.md#lindgren-dental) | Dental | ✅ | ✅ | — | Flex Dental |
| [James Dental](industries/dental.md#james-dental) | Dental | ✅ | ✅ | ✅ | — |
| [7 Gold Agency](industries/agencies-and-consultants.md#7-gold-agency) | Agencies and consultants | ✅ | ✅ | — | Calendly |
| [Sheyenne Dental](industries/dental.md#sheyenne-dental) | Dental | ✅ | ✅ | ✅ | — |
| [Through Therapy Collective](industries/health-and-wellness.md#through-therapy-collective) | Health and wellness | ✅ | ✅ | ✅ | — |
| [NXT GEN WEB](industries/agencies-and-consultants.md#nxt-gen-web) | Agencies and consultants | ✅ | ✅ | — | — |
| [Puget Sound Psychotherapy and Psychiatry](industries/health-and-wellness.md#puget-sound-psychotherapy-and-psychiatry) | Health and wellness | ✅ | ✅ | — | — |
| [Dentist in Reno NV](industries/dental.md#dentist-in-reno-nv) | Dental | ✅ | ✅ | — | — |

## Newly listed

- [Gentle Dental of New England](industries/dental.md#gentle-dental-of-new-england) · Dental · 2026-12-11
- [Securus360](industries/saas-and-dev-tools.md#securus360) · SaaS and developer tools · 2026-12-09
- [VoiceScriber](industries/saas-and-dev-tools.md#voicescriber) · SaaS and developer tools · 2026-12-09
- [LiveKit](industries/saas-and-dev-tools.md#livekit) · SaaS and developer tools · 2026-12-09
- [Green Circuits](industries/saas-and-dev-tools.md#green-circuits) · SaaS and developer tools · 2026-12-09
- [Sociality.io](industries/saas-and-dev-tools.md#socialityio) · SaaS and developer tools · 2026-12-09
- [MilleCheck.ai](industries/saas-and-dev-tools.md#millecheckai) · SaaS and developer tools · 2026-12-09
- [Landee Industries](industries/saas-and-dev-tools.md#landee-industries) · SaaS and developer tools · 2026-12-09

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
