# Awesome Agent-Ready Sites

Real websites that AI assistants can read, understand and act on, sorted by industry. Each entry shows the actual `llms.txt`, the JSON-LD business record and the booking or reservation path an agent can use, copied from the live site.

A bot re-checks the list every day, so entries come and go as sites change.

**Updated {{updated}} · {{checked}} sites checked · {{listed}} listed**

People now ask ChatGPT, Claude, Gemini and Perplexity to find a dentist, a lawyer or a plumber, and more and more often to book one. The assistant can only recommend what it can read, and can only book what it can find a way to book. Most advice on this is abstract. This list is the concrete version: what the sites that get it right actually publish.

[Check your own site]({{scan}}) · [How the checks work](#how-the-checks-work) · [Add a site](#add-a-site) · [Guides](#guides)

## What counts as agent-ready

The bot looks for four signals any crawler can see:

1. **A business record.** JSON-LD on the homepage (`LocalBusiness`, `Dentist`, `LegalService`, `Restaurant`, `Organization`…) with at least four useful fields: name, address, phone, hours, area served, services, ratings.
2. **A way to act.** A Schema.org `potentialAction` (`ReserveAction`, `ScheduleAction`, `OrderAction`…) or a booking provider an agent can use (Zocdoc, OpenTable, Calendly, ServiceTitan…).
3. **An llms.txt.** A Markdown map of the site at `/llms.txt`. Optional, and no major engine has said it uses one, but it is a cheap, honest summary of what you do.
4. **AI crawlers allowed in.** No `Disallow: /` for GPTBot, ClaudeBot, PerplexityBot and friends in `robots.txt`, and the homepage answers a ClaudeBot request.

A site is listed when it lets AI crawlers in and shows at least two of the first three.

