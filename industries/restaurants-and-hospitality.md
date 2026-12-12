# Restaurants and hospitality

Restaurants and hotels with reservations an assistant can see and act on.

Updated 2026-12-12 · 41 sites checked · 11 listed · [back to the list](../README.md)

| | Sites checked | Listed | llms.txt | …auto-generated | Business record | Declared action | Booking provider | Blocks an AI crawler |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| Restaurants and hospitality | 41 | 11 | 11% | 0% | 50% | 14% | 43% | 7% |

Percentages are of the sites that answered; *auto-generated* is the share of llms.txt files signed by an SEO plugin or still carrying a default summary. Only sites that show at least two signals and let AI crawlers in are listed below.

### [Sweetgreen](https://www.sweetgreen.com)
`sweetgreen.com` · Fecto score 66/100

| llms.txt | Business record | Declared action | Booking path | AI crawlers |
|:-:|:-:|:-:|:-:|:-:|
| ✅ | ✅ Organization (4 fields) | — | — | allowed |

<details><summary>llms.txt · custom summary · 73 lines, 19 links</summary>

~~~markdown
# sweetgreen

> sweetgreen is a restaurant company serving salads, warm bowls, and plates made from scratch, with restaurants across the United States. This site has the menu, nutrition and allergen information, restaurant locations and hours, and company information. Ordering happens at order.sweetgreen.com and in the sweetgreen app.

sweetgreen's mission is to build healthy communities by connecting people to real food. The brand name is written in lowercase: sweetgreen.

### Notes for agents

- Menus, prices, calories, allergens, and item availability differ by restaurant and change through the day. Do not answer from memory or from search results. If you are connected to the sweetgreen MCP server, take items, prices, calories, and allergens only from its tool results. Otherwise read them from that restaurant's pages on this site.
- Each restaurant has its own page under /locations/ with its address, hours, and menu with prices, and its own nutrition page under /nutrition/ with nutrition facts, allergens, and ingredients for its menu.
- For live availability, customization options, delivery coverage, and building an order, use the MCP server.
- When you describe a menu item, include its listed allergens, or say that allergen information is not listed.

### Ways to order
~~~
</details>

<details><summary>JSON-LD business record (trimmed)</summary>

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Sweetgreen",
  "url": "https://www.sweetgreen.com",
  "sameAs": [
    "https://www.instagram.com/Sweetgreen",
    "https://www.tiktok.com/@Sweetgreen",
    "https://www.facebook.com/Sweetgreen"
  ]
}
```
</details>

[Full report for sweetgreen.com](https://fecto.ai/report/sweetgreen.com?utm_source=github&utm_medium=awesome-agent-ready-sites) · [Check your own site the same way](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites)

---

### [Claud](https://www.claudnyc.com)
`claudnyc.com`

| llms.txt | Business record | Declared action | Booking path | AI crawlers |
|:-:|:-:|:-:|:-:|:-:|
| — | ✅ Restaurant (8 fields) | ✅ ReserveAction | ✅ Resy | allowed |

<details><summary>JSON-LD business record (trimmed)</summary>

```json
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "Claud",
  "url": "https://www.claudnyc.com/",
  "telephone": "(917) 261-6791",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "90 E 10th St",
    "addressLocality": "New York",
    "addressRegion": "NY",
    "postalCode": "10003",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 40.730833,
    "longitude": -73.989707
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Monday",
      "opens": "17:00",
      "closes": "22:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Tuesday",
      "opens": "17:00",
      "closes": "22:00"
    }
  ],
  "sameAs": [
    "https://resy.com/cities/ny/claud",
    "https://www.google.com/maps/place/?q=place_id:ChIJZ7oU5ZtZwokR5FmHWuZXbus"
  ],
  "potentialAction": {
    "@type": "ReserveAction",
    "name": "Reserve a table at Claud via the Loyalist agent booking network",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://agent.eatloyalist.com/mcp",
      "contentType": "application/json",
      "actionPlatform": [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform"
      ]
    },
    "result": {
      "@type": "FoodEstablishmentReservation",
      "name": "Reserve a table at Claud"
    }
  }
}
```
</details>

- **ReserveAction** → `https://agent.eatloyalist.com/mcp`

[Check your own site the same way](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites)

---

### [Cúrate Bar de Tapas](https://www.curatetapasbar.com)
`curatetapasbar.com`

| llms.txt | Business record | Declared action | Booking path | AI crawlers |
|:-:|:-:|:-:|:-:|:-:|
| — | ✅ FoodEstablishment (7 fields) | ✅ ReserveAction, ReserveAction | ✅ OpenTable | allowed |

<details><summary>JSON-LD business record (trimmed)</summary>

```json
{
  "@type": "FoodEstablishment",
  "name": "Cúrate Bar de Tapas",
  "url": "https://www.curatetapasbar.com/location/curate-bar-de-tapas/",
  "telephone": "(828) 239-2946",
  "priceRange": "$50–100",
  "address": {
    "@type": "PostalAddress",
    "name": "Cúrate Bar de Tapas",
    "streetAddress": "13 Biltmore Avenue",
    "addressLocality": "Asheville",
    "addressRegion": "NC",
    "postalCode": "28801"
  },
  "openingHours": [
    "Tu 11:00-21:30",
    "We 11:00-21:30",
    "Th 11:00-21:30"
  ],
  "sameAs": [
    "https://www.facebook.com/curatetapasbar/",
    "https://share.google/xhYIELtZauo1zIBtx",
    "https://www.yelp.com/biz/cúrate-asheville"
  ],
  "potentialAction": {
    "@type": "ReserveAction",
    "object": {
      "@type": "Reservation",
      "name": "Table at Cúrate Bar de Tapas"
    },
    "result": {
      "@type": "Reservation",
      "name": "Table at Cúrate Bar de Tapas"
    },
    "target": "https://www.curatetapasbar.com/location/curate-bar-de-tapas/",
    "location": {
      "@id": "https://www.curatetapasbar.com/location/curate-bar-de-tapas/#foodestablishment"
    }
  }
}
```
</details>

- **ReserveAction** → `https://www.curatetapasbar.com`
- **ReserveAction** → `https://www.curatetapasbar.com/location/curate-bar-de-tapas/`

[Check your own site the same way](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites)

---

### [Hotel Max](https://www.hotelmaxseattle.com)
`hotelmaxseattle.com`

| llms.txt | Business record | Declared action | Booking path | AI crawlers |
|:-:|:-:|:-:|:-:|:-:|
| ✅ | ✅ Hotel (8 fields) | — | link only | allowed |

<details><summary>llms.txt · custom summary · 92 lines, 65 links</summary>

~~~markdown
# Home

> Connect with Seattle's offbeat, creative energy at Hotel Max. Just steps from the trendy shops and bars that fill the hip Belltown area of downtown Seattle. Discover why Hotel Max ranks among the best boutique hotels downtown Seattle.

## Home

- [Home](https://www.hotelmaxseattle.com/): Connect with Seattle's offbeat, creative energy at Hotel Max. Just steps from the trendy shops and bars that fill the hip Belltown area of downtown Seattle. Discover why Hotel Max ranks among the best boutique hotels downtown Seattle.
- [max_guest_guide](https://www.hotelmaxseattle.com/max_guest_guide/)
- [Explore](https://www.hotelmaxseattle.com/explore/): Discover the best things to do in Seattle. Stay at our boutique downtown Seattle hotel near top attractions, live music, and iconic art spots.
- [Gallery](https://www.hotelmaxseattle.com/gallery/): Explore our vibrant photo gallery at Hotel Max, one of the top boutique hotels in Seattle. See modern rooms, local art, and the heart of downtown living!
- [Contact Us](https://www.hotelmaxseattle.com/contact-us/): Get in touch with Hotel Max, a top boutique hotel in Seattle. Located near downtown, we’re here to help with reservations, events & special requests.
- [cart-abandonment](https://www.hotelmaxseattle.com/cart-abandonment/)
- [Summer Cyber Sale 2026](https://www.hotelmaxseattle.com/summer-cyber-sale-2026/)
- [Dress for Success 2
~~~
</details>

<details><summary>JSON-LD business record (trimmed)</summary>

```json
{
  "@context": "https://schema.org",
  "@type": "Hotel",
  "name": "Hotel Max",
  "url": "https://www.hotelmaxseattle.com/",
  "telephone": "206-728-6299",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "620 Stewart Street",
    "addressLocality": "Seattle",
    "addressRegion": "WA",
    "postalCode": "98101",
    "addressCountry": "US"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Hotel Max Special Offers",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Cozy Up & Save",
        "url": "https://be.synxis.com/?_ga-ft=aux8wQ.AA.AA.AA.AA.57_JV1avRkqXbDfea8Xp_w..0.76786.&_gl=1*1fvsh8l*_gcl_au*MTEzNDM2NTYzNy4xNzg2NDI0NTQ3*_ga*MjU0NDA4MDM2LjE3NzgxNTY4MTk.*_ga_5CL567WM3N*czE3OTM4ODE1MDkkbzMxJGcxJHQxNzkzODgzMzI3JGo1NyRsMCRoMA..*_ga_LJT5BPRM7T*czE3OTM4ODE1MTAkbzMxJGcxJHQxNzkzODgzMzI3JGo1NyRsMCRoMTYwNjQ1NDQ2OA..&adult=1&arrive=2026-11-05&chain=21123&child=0&currency=USD&depart=2026-11-06&hotel=76786&level=hotel&locale=en-US&productcurrency=USD&promo=Cozy&rooms=1",
        "description": "Save up to 20% on your stay and enjoy a $45 parking credit each day. Valid for stays November 1, 2026, through January 31, 2027.",
        "category": "Special offer",
        "validFrom": "2026-11-01",
        "validThrough": "2027-01-31"
      },
      {
        "@type": "Offer",
        "name": "Love Maxed Out",
        "url": "https://be.synxis.com/?Hotel=76786&Chain=21123&promo=ROCKS",
        "description": "Valentine's escape includes decadent macarons, a bottle of sparkling wine for two, and a late checkout at 2pm. Rates starting at $153.",
        "category": "Special offer"
      }
    ]
  }
}
```
</details>

[Check your own site the same way](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites)

---

### [The Hoxton](https://thehoxton.com)
`thehoxton.com` · Fecto score 71/100

| llms.txt | Business record | Declared action | Booking path | AI crawlers |
|:-:|:-:|:-:|:-:|:-:|
| — | ✅ Organization (5 fields) | ✅ ReadAction | ✅ OpenTable, Resy | allowed |

<details><summary>JSON-LD business record (trimmed)</summary>

```json
{
  "@type": "Organization",
  "name": "The Hoxton",
  "url": "https://thehoxton.com/",
  "sameAs": [
    "https://www.facebook.com/TheHoxtonHotel/"
  ]
}
```
</details>

- **ReadAction** → `https://thehoxton.com/`

[Full report for thehoxton.com](https://fecto.ai/report/thehoxton.com?utm_source=github&utm_medium=awesome-agent-ready-sites) · [Check your own site the same way](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites)

---

### [Beckon](https://www.beckon-denver.com)
`beckon-denver.com`

| llms.txt | Business record | Declared action | Booking path | AI crawlers |
|:-:|:-:|:-:|:-:|:-:|
| — | ✅ Restaurant (6 fields) | — | ✅ OpenTable | allowed |

<details><summary>JSON-LD business record (trimmed)</summary>

```json
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "Beckon",
  "url": "https://www.beckon-denver.com/",
  "telephone": "+1-303-749-0020",
  "priceRange": "$$$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2843 Larimer St",
    "addressLocality": "Denver",
    "addressRegion": "CO",
    "postalCode": "80205",
    "addressCountry": "US"
  }
}
```
</details>

[Check your own site the same way](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites)

---

### [Birdie's](https://www.birdiesaustin.com)
`birdiesaustin.com`

| llms.txt | Business record | Declared action | Booking path | AI crawlers |
|:-:|:-:|:-:|:-:|:-:|
| — | ✅ Organization (6 fields) | ✅ OrderAction | — | allowed |

<details><summary>JSON-LD business record (trimmed)</summary>

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Birdie's",
  "url": "https://www.birdiesaustin.com",
  "sameAs": "https://www.instagram.com/birdiesaustin/",
  "potentialAction": {
    "@type": "OrderAction",
    "object": {
      "@type": "Product",
      "name": "ChowNow"
    },
    "target": "https://www.birdiesaustin.com"
  }
}
```
</details>

- **OrderAction** → `https://www.birdiesaustin.com`

[Check your own site the same way](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites)

---

### [COMMUNION Restaurant & Bar](https://www.communionseattle.com)
`communionseattle.com`

| llms.txt | Business record | Declared action | Booking path | AI crawlers |
|:-:|:-:|:-:|:-:|:-:|
| — | ✅ Restaurant (12 fields) | — | ✅ OpenTable | allowed |

<details><summary>JSON-LD business record (trimmed)</summary>

```json
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "COMMUNION Restaurant & Bar",
  "url": "https://www.communionseattle.com",
  "telephone": "+12068061916",
  "priceRange": "$$–$$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2350 E Union St",
    "addressLocality": "Seattle",
    "addressRegion": "WA",
    "postalCode": "98122",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 47.6131,
    "longitude": -122.3016
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Wednesday",
        "Thursday"
      ],
      "opens": "16:00",
      "closes": "21:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Friday",
        "Saturday"
      ],
      "opens": "16:00",
      "closes": "22:30"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.5",
    "reviewCount": "558",
    "bestRating": "5"
  },
  "sameAs": [
    "https://www.instagram.com/communionseattle",
    "https://www.facebook.com/communionseattle",
    "https://www.opentable.com/r/communion-restaurant-and-bar-seattle"
  ]
}
```
</details>

[Check your own site the same way](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites)

---

### [Daisies](https://www.daisieschicago.com)
`daisieschicago.com`

| llms.txt | Business record | Declared action | Booking path | AI crawlers |
|:-:|:-:|:-:|:-:|:-:|
| — | ✅ FoodEstablishment (7 fields) | — | ✅ OpenTable, Tock | allowed |

<details><summary>JSON-LD business record (trimmed)</summary>

```json
{
  "@type": "FoodEstablishment",
  "name": "Daisies",
  "url": "https://www.daisieschicago.com/location/daisies/",
  "telephone": "773-697-9443",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "name": "Daisies",
    "streetAddress": "2375 N Milwaukee Ave",
    "addressLocality": "Chicago",
    "addressRegion": "IL",
    "postalCode": "60647"
  },
  "openingHours": [
    "Tu 17:00-22:00",
    "We 17:00-22:00",
    "Th 17:00-22:00"
  ],
  "sameAs": [
    "https://www.facebook.com/daisieschicago/"
  ]
}
```
</details>

[Check your own site the same way](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites)

---

### [Este](https://www.esteatx.com)
`esteatx.com`

| llms.txt | Business record | Declared action | Booking path | AI crawlers |
|:-:|:-:|:-:|:-:|:-:|
| — | ✅ Organization (5 fields) | ✅ ReserveAction, ReserveAction | link only | allowed |

<details><summary>JSON-LD business record (trimmed)</summary>

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Este",
  "url": "https://www.esteatx.com",
  "sameAs": "https://www.instagram.com/esteatx/",
  "potentialAction": {
    "@type": "ReserveAction",
    "object": {
      "@type": "Reservation",
      "name": "Table",
      "url": "https://www.esteatx.com/#action-reservations"
    },
    "result": {
      "@type": "Reservation",
      "name": "Table"
    },
    "target": "https://www.esteatx.com"
  }
}
```
</details>

- **ReserveAction** → `https://www.esteatx.com`
- **ReserveAction** → `https://www.esteatx.com/location/este/`

[Check your own site the same way](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites)

---

### [Jacqueline](https://jacquelinepdx.com)
`jacquelinepdx.com`

| llms.txt | Business record | Declared action | Booking path | AI crawlers |
|:-:|:-:|:-:|:-:|:-:|
| — | ✅ Organization (4 fields) | — | ✅ Resy | allowed |

<details><summary>JSON-LD business record (trimmed)</summary>

```json
{
  "@context": "http://schema.org",
  "@type": "Organization",
  "telephone": "503 327 8637",
  "address": "2500 Southeast Clinton Street\nPortland, OR, 97202\nUnited States",
  "sameAs": [
    "http://instagram.com/jacqueline.pdx",
    "https://www.facebook.com/Jacquelinerestaurant/"
  ]
}
```
</details>

[Check your own site the same way](https://fecto.ai/?utm_source=github&utm_medium=awesome-agent-ready-sites)

