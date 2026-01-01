# Milestone 1: UI with Dummy Data ✅

## Setup
- [x] Initialize React + Vite project
- [x] Install TailwindCSS
- [x] Set up project folder structure

## Data
- [x] Create `cities.json` with top 100 European cities
- [x] Create `mockResults.json` with sample activity recommendations

## Components
- [x] CityDropdown - searchable dropdown with 100 cities
- [x] ActivitySelector - multi-select chips + "Choose for me" toggle
- [x] IntensitySlider - 1-10 scale (conditionally shown)
- [x] SchedulePicker - date picker OR day-of-week dropdown
- [x] DistanceSlider - 10-100 km range
- [x] PreferencesInput - optional free-text field
- [x] SearchButton - triggers search with loading state

## Results Display
- [x] ResultCard - emoji, title, description, location, price, CTA
- [x] ResultsList - renders 0-5 cards
- [x] EmptyState - "No results" with suggestions
- [x] LoadingState - skeleton cards while searching

## Layout
- [x] Header with app title and hero banner image
- [x] SearchForm combining all inputs
- [x] Responsive layout (mobile-first)
- [x] Icons component library (Icons.jsx)

## Polish
- [x] Form validation (city required)
- [x] Smooth transitions on filter changes
- [x] Color-coded intensity slider
- [x] Gradient result card headers

---

# Milestone 2: Claude API Integration

## Backend Setup
- [ ] Initialize Express.js project in `/backend`
- [ ] Install dependencies (express, cors, anthropic)
- [ ] Create basic server with health check endpoint
- [ ] Set up environment variables for API keys

## API Endpoint
- [ ] Create `POST /api/search` endpoint
- [ ] Validate incoming request body (city, activities, intensity, distance, etc.)
- [ ] Build prompt from user inputs (use prompt.md template)
- [ ] Call Claude API with web search tool enabled
- [ ] Parse Claude's JSON response
- [ ] Return formatted results to frontend

## Claude API Integration
- [ ] Configure Anthropic client with API key
- [ ] Implement web search tool (`web_search_20250305`)
- [ ] Set appropriate max_tokens and model (claude-sonnet-4-20250514)
- [ ] Handle streaming vs non-streaming response
- [ ] Extract and validate JSON from Claude's response

## Error Handling
- [ ] Handle Claude API errors (rate limits, timeouts)
- [ ] Implement retry logic (1 retry on failure)
- [ ] Return user-friendly error messages
- [ ] Fallback to mock data if API unavailable

## Frontend Integration
- [ ] Update App.jsx to call real API instead of mock data
- [ ] Add API base URL configuration (dev vs prod)
- [ ] Handle API loading and error states
- [ ] Display API errors to user gracefully

## Testing
- [ ] Test with various city/activity combinations
- [ ] Verify distance filtering works correctly
- [ ] Test "Choose for me" with different intensity levels
- [ ] Test error handling (disconnect network, invalid inputs)

---

# Milestone 3: Polish & Deploy (Future)

## Production Readiness
- [ ] Add rate limiting to API endpoint
- [ ] Set up environment-based configuration
- [ ] Add request logging
- [ ] Implement caching for repeated searches

## Deployment
- [ ] Deploy frontend to Vercel
- [ ] Deploy backend to Railway/Render
- [ ] Set up production environment variables
- [ ] Configure CORS for production domain

## Documentation
- [ ] Update README with setup instructions
- [ ] Document API endpoints
- [ ] Add contributing guidelines
