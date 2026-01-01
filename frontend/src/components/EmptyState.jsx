import { MapIcon, AdjustmentsIcon, SparklesIcon, LocationIcon } from './Icons'

export default function EmptyState({ cityName }) {
  return (
    <div className="text-center py-12 px-6 bg-gradient-to-b from-gray-50 to-white rounded-2xl border-2 border-dashed border-gray-200">
      <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <MapIcon className="w-10 h-10 text-orange-500" />
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">
        No adventures found near {cityName || 'this location'}
      </h3>
      <p className="text-gray-500 mb-6 max-w-md mx-auto">
        We couldn't find activities matching your criteria. Try these suggestions:
      </p>
      <div className="grid gap-3 max-w-sm mx-auto text-left">
        <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <MapIcon className="w-5 h-5 text-blue-600" />
          </div>
          <span className="text-gray-700 text-sm">Expand your search radius to 50-100 km</span>
        </div>
        <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <AdjustmentsIcon className="w-5 h-5 text-green-600" />
          </div>
          <span className="text-gray-700 text-sm">Select different activity types</span>
        </div>
        <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <SparklesIcon className="w-5 h-5 text-purple-600" />
          </div>
          <span className="text-gray-700 text-sm">Try "Choose for me" with a lower intensity</span>
        </div>
        <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
            <LocationIcon className="w-5 h-5 text-orange-600" />
          </div>
          <span className="text-gray-700 text-sm">Search in a nearby major city</span>
        </div>
      </div>
    </div>
  )
}
