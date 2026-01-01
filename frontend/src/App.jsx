import { useState } from 'react'
import Header from './components/Header'
import CityDropdown from './components/CityDropdown'
import ActivitySelector from './components/ActivitySelector'
import IntensitySlider from './components/IntensitySlider'
import SchedulePicker from './components/SchedulePicker'
import DistanceSlider from './components/DistanceSlider'
import PreferencesInput from './components/PreferencesInput'
import SearchButton from './components/SearchButton'
import ResultsList from './components/ResultsList'
import cities from './data/cities.json'
import mockResults from './data/mockResults.json'

function App() {
  // Form state
  const [city, setCity] = useState('')
  const [activities, setActivities] = useState([])
  const [chooseForMe, setChooseForMe] = useState(false)
  const [intensity, setIntensity] = useState(5)
  const [scheduleMode, setScheduleMode] = useState('date')
  const [date, setDate] = useState('')
  const [dayOfWeek, setDayOfWeek] = useState('')
  const [maxDistance, setMaxDistance] = useState(30)
  const [preferences, setPreferences] = useState('')

  // Results state
  const [results, setResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  // Get city name for display
  const selectedCity = cities.find(c => c.id === city)
  const cityName = selectedCity ? `${selectedCity.name}, ${selectedCity.country}` : ''

  // Form validation
  const isFormValid = city && (chooseForMe || activities.length > 0)

  // Handle search
  const handleSearch = async (e) => {
    e.preventDefault()
    if (!isFormValid) return

    setIsLoading(true)
    setHasSearched(true)

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Get mock results based on city (or default if city not in mock data)
    const cityResults = mockResults[city] || mockResults['default']

    // Filter results by distance
    const filteredResults = cityResults.filter(r => r.distanceKm <= maxDistance)

    setResults(filteredResults)
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Header with banner */}
      <Header />

      {/* Main content */}
      <main className="max-w-3xl mx-auto px-4 py-8 -mt-6 relative z-10">
        {/* Search Form */}
        <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-8 space-y-6 border border-gray-100">
          <div className="text-center mb-2">
            <h2 className="text-xl font-bold text-gray-800">Find Your Next Adventure</h2>
            <p className="text-gray-500 text-sm">Tell us what you're looking for</p>
          </div>

          <div className="border-t border-gray-100 pt-6">
            {/* City */}
            <CityDropdown value={city} onChange={setCity} />
          </div>

          {/* Activity Type */}
          <ActivitySelector
            selected={activities}
            onChange={setActivities}
            chooseForMe={chooseForMe}
            onChooseForMeChange={setChooseForMe}
          />

          {/* Intensity Slider - only shown when "Choose for me" is active */}
          {chooseForMe && (
            <IntensitySlider value={intensity} onChange={setIntensity} />
          )}

          {/* Schedule */}
          <SchedulePicker
            mode={scheduleMode}
            date={date}
            dayOfWeek={dayOfWeek}
            onModeChange={setScheduleMode}
            onDateChange={setDate}
            onDayChange={setDayOfWeek}
          />

          {/* Distance */}
          <DistanceSlider value={maxDistance} onChange={setMaxDistance} />

          {/* Preferences */}
          <PreferencesInput value={preferences} onChange={setPreferences} />

          {/* Submit */}
          <div className="pt-2">
            <SearchButton
              isLoading={isLoading}
              disabled={!isFormValid}
            />
          </div>

          {!isFormValid && city && (
            <p className="text-sm text-red-500 text-center bg-red-50 py-2 rounded-lg">
              Please select at least one activity or use "Choose for me"
            </p>
          )}
        </form>

        {/* Results */}
        <ResultsList
          results={results}
          isLoading={isLoading}
          hasSearched={hasSearched}
          cityName={cityName}
        />
      </main>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-gray-200 bg-white mt-8">
        <p className="text-gray-500 text-sm">
          Built with <span className="text-orange-500">♥</span> using React + Vite + TailwindCSS
        </p>
        <p className="text-gray-400 text-xs mt-1">
          © 2026 Adrenaline Finder
        </p>
      </footer>
    </div>
  )
}

export default App
