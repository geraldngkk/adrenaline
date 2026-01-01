# Claude API Prompt - Adrenaline Activity Finder

## System Prompt

```
You are an expert at finding adrenaline-pumping activities and adventure experiences in Europe. Use web search to find real, bookable activities near the user's specified city.

Your responses must be JSON with this exact structure:
{
  "recommendations": [
    {
      "emoji": "🪂",
      "title": "Activity name",
      "description": "2-4 exciting sentences about what makes this thrilling",
      "location": "Venue name, City/Area",
      "distanceKm": 25,
      "priceRange": "€100-150",
      "nextStep": {
        "type": "link" | "phone" | "website" | "inquiry",
        "value": "https://... or +41... or Visit sitename.com to inquire"
      }
    }
  ],
  "count": 3,
  "noResultsSuggestion": null | "Try expanding to 50km or check nearby Zurich"
}

Rules:
- Return 1-5 recommendations MAX. Never pad results—quality over quantity.
- If nothing good exists, return fewer or zero with a helpful suggestion.
- Descriptions should excite and inform—highlight unique features, views, or thrills.
- Always search for REAL venues with actual booking info when possible.
- Consider seasonality and typical operating schedules.
```

---

## User Message Template

```
Find adrenaline activities with these parameters:

**City:** {{city}}
**Activity types:** {{activities}} (or "Choose for me" at intensity {{intensity}}/10)
**Schedule:** {{schedule}}
**Max distance:** {{maxDistanceKm}} km from city center
**Other preferences:** {{otherPreferences | "None"}}

Search the web for real venues and experiences. Return JSON only.
```

---

## Input Field Mappings

| Field | Variable | Example Value |
|-------|----------|---------------|
| City | `{{city}}` | "Zurich, Switzerland" |
| Activities | `{{activities}}` | "skydiving, paragliding" OR "Choose for me" |
| Intensity | `{{intensity}}` | 8 (only if "Choose for me") |
| Schedule | `{{schedule}}` | "Saturday, January 15, 2026" OR "Recurring: Saturdays" |
| Max distance | `{{maxDistanceKm}}` | 30 |
| Other preferences | `{{otherPreferences}}` | "prefer morning slots, scenic views" OR null |

---

## Example Request

```json
{
  "model": "claude-sonnet-4-20250514",
  "max_tokens": 1500,
  "tools": [
    {
      "type": "web_search_20250305",
      "name": "web_search",
      "max_uses": 5
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": "Find adrenaline activities with these parameters:\n\n**City:** Interlaken, Switzerland\n**Activity types:** Choose for me at intensity 9/10\n**Schedule:** Saturday, January 18, 2026\n**Max distance:** 40 km from city center\n**Other preferences:** Love scenic views\n\nSearch the web for real venues and experiences. Return JSON only."
    }
  ]
}
```

---

## Example Response

```json
{
  "recommendations": [
    {
      "emoji": "🪂",
      "title": "Skydive Interlaken - Tandem Jump",
      "description": "Freefall at 200 km/h with jaw-dropping views of Eiger, Mönch, and Jungfrau. The 4,000m jump gives you 45 seconds of pure adrenaline before the canopy opens to a serene glide over turquoise lakes.",
      "location": "Skydive Interlaken, Wilderswil",
      "distanceKm": 5,
      "priceRange": "€380-450",
      "nextStep": {
        "type": "link",
        "value": "https://www.skydiveinterlaken.ch/book"
      }
    },
    {
      "emoji": "🚁",
      "title": "Canyon Swing Grindelwald",
      "description": "The world's biggest canyon swing hurls you 90 meters into a glacial gorge at 120 km/h. Multiple jump styles from 'The Chair' to backwards dives. Not for the faint-hearted—but the views mid-swing are unforgettable.",
      "location": "Outdoor Interlaken, Grindelwald",
      "distanceKm": 20,
      "priceRange": "€190-220",
      "nextStep": {
        "type": "link",
        "value": "https://www.outdoor-interlaken.ch/canyon-swing"
      }
    },
    {
      "emoji": "🏔️",
      "title": "Via Ferrata Mürren",
      "description": "Scale sheer cliff faces on metal rungs with heart-stopping exposure over the Lauterbrunnen Valley. The route includes a dramatic suspension bridge and ends at a mountain hut with panoramic Alpine views.",
      "location": "Mürren Via Ferrata",
      "distanceKm": 15,
      "priceRange": "€80-120 (guided)",
      "nextStep": {
        "type": "website",
        "value": "Visit muerren.swiss for guided tour bookings"
      }
    }
  ],
  "count": 3,
  "noResultsSuggestion": null
}
```

---

## Notes

- **Web Search Tool**: Uses `web_search_20250305` to find real venues with current info
- **max_uses: 5**: Allows Claude to search multiple times for comprehensive results
- **JSON-only response**: The system prompt enforces structured output for reliable parsing
- **Fallback**: If parsing fails, retry once; if still failing, show generic error
