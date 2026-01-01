import { useState, useRef, useEffect } from 'react'
import cities from '../data/cities.json'
import { LocationIcon, ChevronDownIcon, SearchIcon } from './Icons'

export default function CityDropdown({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const dropdownRef = useRef(null)

  // Filter cities based on search input
  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(search.toLowerCase()) ||
    city.country.toLowerCase().includes(search.toLowerCase())
  )

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const selectedCity = cities.find(c => c.id === value)

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
        <LocationIcon className="w-4 h-4 text-orange-500" />
        City
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 text-left bg-white border-2 border-gray-200 rounded-xl shadow-sm hover:border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
            <LocationIcon className="w-4 h-4 text-orange-600" />
          </div>
          {selectedCity ? (
            <span className="font-medium">{selectedCity.name}, <span className="text-gray-500">{selectedCity.country}</span></span>
          ) : (
            <span className="text-gray-400">Select a city...</span>
          )}
        </div>
        <ChevronDownIcon className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-xl max-h-80 overflow-hidden">
          <div className="p-3 border-b border-gray-100 bg-gray-50">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search cities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                autoFocus
              />
            </div>
          </div>
          <ul className="max-h-56 overflow-y-auto">
            {filteredCities.map(city => (
              <li key={city.id}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(city.id)
                    setIsOpen(false)
                    setSearch('')
                  }}
                  className={`w-full px-4 py-3 text-left hover:bg-orange-50 flex items-center gap-3 transition-colors ${
                    value === city.id ? 'bg-orange-100' : ''
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    value === city.id ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                    <LocationIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className={`font-medium ${value === city.id ? 'text-orange-700' : ''}`}>{city.name}</span>
                    <span className="text-gray-400 ml-1">{city.country}</span>
                  </div>
                </button>
              </li>
            ))}
            {filteredCities.length === 0 && (
              <li className="px-4 py-6 text-center text-gray-500">
                <LocationIcon className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                No cities found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
