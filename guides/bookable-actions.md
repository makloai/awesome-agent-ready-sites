# Tell agents how to book you

When someone says "book me a cleaning next week" to an assistant, the assistant needs two things from your site: proof that booking is possible, and a path it can follow. This is the rarest signal in the list. Only a few percent of the sites checked declare a booking action at all.

## Two ways sites do it today

**1. Declare it in Schema.org.** Add a `potentialAction` to your business record. Use `ReserveAction` for appointments and tables and `OrderAction` for orders. Schema.org has no quote action, so service businesses usually point a `ReserveAction` at their estimate or booking page.

```json
"potentialAction": {
  "@type": "ReserveAction",
  "target": {
    "@type": "EntryPoint",
    "urlTemplate": "https://example.com/book",
    "actionPlatform": ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"]
  },
  "result": { "@type": "Reservation", "name": "New patient exam" }
}
```

**2. Use a booking provider agents already understand.** Sites in this list use Zocdoc, NexHealth, Flex Dental and LocalMed (dental), ServiceTitan and Housecall Pro (home services), OpenTable, Resy and Tock (restaurants), Calendly and Cal.com (consultants and agencies). A recognizable provider link is a strong hint even without markup.

Best is both: the declared action points at the provider's booking page.

## What still breaks

- "Book now" opens a phone number or a contact form with ten required fields. An agent can't finish it.
- The booking widget only loads after a cookie banner or in an iframe with no link an agent can follow.
- The booking page is not linked from the homepage at all.

## Going further

If your intake is a form, make it a form an agent can fill: [Dashform](https://getaiform.com/?utm_source=github&utm_medium=awesome-agent-ready-sites) publishes forms and booking funnels with an MCP endpoint, so an assistant can ask the questions, check fit and book on the visitor's behalf. A conversational scheduler such as [Yoya](https://yoya.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites) does the same for calendar booking. Disclosure: both are made by the maintainers of this list.
