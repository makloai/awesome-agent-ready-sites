# Let AI crawlers in (or keep them out on purpose)

An assistant can only recommend what it has been able to read. In this list, roughly one site in ten turns at least one AI crawler away, and many of them don't know it: the block comes from a security product, not a decision.

## Two ways sites block AI without meaning to

1. **robots.txt.** A `Disallow: /` under `User-agent: GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended` or a blanket `User-agent: *` rule.
2. **Bot protection.** Cloudflare's bot fight mode, a WAF or a hosting firewall answers AI user agents with 403 or a challenge page, while the site looks fine in a browser. robots.txt says "allowed", the server says no.

## The crawlers that matter

| User agent | Used for |
|---|---|
| `OAI-SearchBot` | ChatGPT search results |
| `ChatGPT-User` | ChatGPT fetching a page a user asked about |
| `GPTBot` | OpenAI model training |
| `ClaudeBot` / `Claude-User` | Anthropic training / user-requested fetches |
| `PerplexityBot` | Perplexity answers |
| `Google-Extended` | Gemini training (not Google Search) |
| `Applebot-Extended` | Apple Intelligence training |

You can allow the search and user-request agents and still opt out of training agents. That is a reasonable middle ground.

```txt
User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: GPTBot
Disallow: /
```

## Check what your server really does

```bash
curl -s -o /dev/null -w "%{http_code}\n" -A "ClaudeBot/1.0" https://yoursite.com/
```

Anything but 200 means the assistant sees nothing, whatever robots.txt says.
