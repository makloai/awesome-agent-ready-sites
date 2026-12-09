# A JSON-LD business record assistants can use

Search engines and AI assistants read Schema.org JSON-LD to learn facts they would otherwise guess from your layout: what kind of business you are, where, when you are open, what you offer and how to reach you. It is the single most useful thing on this list, and the most often half-done.

## What the listed sites show

- Most sites have *some* JSON-LD, usually `Organization` or `WebSite` added by a theme. Far fewer have a specific type (`Dentist`, `LegalService`, `HVACBusiness`, `Restaurant`) with an address, phone and opening hours.
- The strongest records in this list carry 10 to 17 fields: specific type, name, url, telephone, address, geo, openingHoursSpecification, priceRange, areaServed, aggregateRating, sameAs, and an offer catalog.

## A template

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Example Family Dental",
  "url": "https://example.com/",
  "telephone": "+1-555-010-0000",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Main St",
    "addressLocality": "Spokane",
    "addressRegion": "WA",
    "postalCode": "99201",
    "addressCountry": "US"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 47.6588, "longitude": -117.4260 },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday"], "opens": "08:00", "closes": "17:00" }
  ],
  "areaServed": ["Spokane", "Spokane Valley"],
  "sameAs": ["https://www.google.com/maps?cid=000", "https://www.facebook.com/example"],
  "potentialAction": {
    "@type": "ReserveAction",
    "target": { "@type": "EntryPoint", "urlTemplate": "https://example.com/book" },
    "result": { "@type": "Reservation", "name": "Dental appointment" }
  }
}
</script>
```

Pick the most specific type: `Dentist`, `Physician`, `LegalService` (or `Attorney`), `HVACBusiness`, `Plumber`, `Electrician`, `Restaurant`, `DaySpa`, `ExerciseGym`, `ProfessionalService`.

## Checklist

- One record per location, on that location's page; the homepage carries the main one.
- Hours in `openingHoursSpecification`, not just in a footer image.
- The same name, address and phone as your Google Business Profile.
- Validate with the [Schema.org validator](https://validator.schema.org/).
