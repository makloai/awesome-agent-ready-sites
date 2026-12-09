# Write an llms.txt that is worth having

`/llms.txt` is a Markdown file at the root of your site that summarizes who you are and links to the pages that matter. The [proposal](https://llmstxt.org) is simple. Be honest with yourself about what it does: no major AI search engine has said it reads llms.txt when ranking or answering. Coding agents and some assistants do fetch it when they are pointed at a site. Treat it as a cheap, accurate summary, not as a ranking trick.

## What the listed sites show

- Across the local businesses in this list, a large share of llms.txt files were made by a WordPress SEO plugin (Rank Math, Yoast, AIOSEO). That is fine, but many still carry the theme's default tagline as the summary, e.g. `> Just another WordPress site`. An assistant that reads it learns nothing.
- The good ones open with one sentence that says what the business does, for whom and where, then list a handful of pages a visitor actually needs: services, prices or insurance, locations and hours, booking.
- SaaS docs (Mintlify, Fern, GitBook) generate long llms.txt files automatically. Those are useful for coding agents, less so for a buyer's assistant.

## A template for a local business

```markdown
# Example Family Dental

> Family and cosmetic dentist in Spokane, WA. New patients welcome, most PPO plans accepted, same-week appointments.

## Book
- [Book an appointment](https://example.com/book): online booking, real open times
- [New patient forms](https://example.com/new-patients)

## Services
- [Cleanings and exams](https://example.com/cleanings)
- [Implants](https://example.com/implants): consult, pricing, financing
- [Emergency dental care](https://example.com/emergency): same-day slots

## Practical
- [Insurance and payment](https://example.com/insurance)
- [Hours and location](https://example.com/contact): 123 Main St, Mon–Thu 8–5
```

## Checklist

- The `>` summary is one real sentence about you, not a tagline.
- The first section is how to book or get a quote.
- 10 to 30 links, not your whole sitemap.
- Served as `text/plain` or `text/markdown`, not an HTML 404 page with status 200.
- Kept in sync: if your plugin generates it, open it once and fix the summary.

See real files in the [industry pages](../README.md#the-state-of-agent-readiness-by-industry).
