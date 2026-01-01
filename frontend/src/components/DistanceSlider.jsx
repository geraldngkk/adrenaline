import { MapIcon } from './Icons'

export default function DistanceSlider({ value, onChange }) {
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
        <MapIcon className="w-4 h-4 text-orange-500" />
        Max Distance: <span className="text-orange-600 font-bold">{value} km</span>
      </label>

      <div className="bg-white border-2 border-gray-200 rounded-xl p-4">
        <input
          type="range"
          min="10"
          max="100"
          step="5"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
        />

        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            10 km
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
            50 km
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-red-400 rounded-full"></span>
            100 km
          </span>
        </div>
      </div>
    </div>
  )
}
