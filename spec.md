# Adrenaline Activity Finder - Specification

## Overview
A web app to find adrenaline-pumping activities near European cities using Claude API with web search.

---

## Requirements

### User Inputs
| Field | Type | Details |
|-------|------|---------|
| City | Dropdown | Top 100 most populated European cities |
| Activity preference | Multi-select OR "Choose for me" | Skydiving, bungee, rock climbing, paragliding, rafting, zip-lining, etc. |
| Intensity level | Slider (1-10) | Only shown when "Choose for me" is selected |
| Schedule | Date picker OR day dropdown | Single date OR recurring day (Mon-Sun) |
| Max distance | Slider (10-100 km) | Default: 30 km |
| Other preferences | Text input (optional) | Free-form additional context |

### Output
- 1-5 recommendations (never pad to reach 5)
- Each recommendation shows:
  - Emoji + bold title
  - 2-4 sentence description
  - Location + distance from city center
  - Estimated price range
  - Next step: booking link, phone, website, or inquiry suggestion
- Zero results: suggest expanding distance or trying nearby cities

### Error Handling
- Search fails: friendly error + suggest different filters
- API timeout: retry once, then show fallback message

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React + Vite |
| Styling | TailwindCSS |
| Backend | Express.js (Node) |
| AI | Claude API with Web Search tool |
| Deployment | Vercel (frontend) + Railway/Render (backend) |

---

## Design Guidelines

### Visual Style
- Clean, modern, high-contrast
- Activity cards with subtle shadows and hover effects
- Mobile-first responsive design

### Colors
- Primary: Bold orange (#F97316) - energy, excitement
- Secondary: Deep blue (#1E40AF) - trust, contrast
- Background: Light gray (#F9FAFB)
- Text: Near-black (#111827)

### Typography
- Headings: Inter (bold)
- Body: Inter (regular)
- Keep it simple - one font family

### UX Principles
- Progressive disclosure: show intensity slider only when "Choose for me" is active
- Instant feedback: loading skeleton while searching
- Clear empty states with actionable suggestions

---

## Milestones

### Milestone 1: UI with Dummy Data
Build complete frontend with static mock data.

**Deliverables:**
- All form components (city dropdown, activity selector, sliders, date picker)
- Results display with sample recommendations
- Responsive layout
- Loading and empty states

**No backend required** - use hardcoded JSON responses.

---

### Milestone 2: Claude API Integration
Connect to Claude API with web search tool for live recommendations.

**Deliverables:**
- Express backend with `/api/search` endpoint
- Claude API integration using web search tool
- Prompt engineering for consistent, quality results
- Error handling and timeout management

**Reference:** https://docs.claude.com/en/docs/agents-and-tools/tool-use/web-search-tool

---

### Milestone 3: Polish & Deploy
Production-ready release.

**Deliverables:**
- Rate limiting on API endpoint
- Analytics (basic usage tracking)
- SEO meta tags
- Production deployment
- README with setup instructions
