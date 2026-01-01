import { FireIcon } from './Icons'

const INTENSITY_LABELS = {
  1: 'Very Mild',
  2: 'Mild',
  3: 'Light',
  4: 'Moderate',
  5: 'Medium',
  6: 'Challenging',
  7: 'Intense',
  8: 'Very Intense',
  9: 'Extreme',
  10: 'Maximum'
}

const INTENSITY_COLORS = {
  1: 'from-green-400 to-green-500',
  2: 'from-green-400 to-green-500',
  3: 'from-lime-400 to-lime-500',
  4: 'from-yellow-400 to-yellow-500',
  5: 'from-yellow-400 to-orange-500',
  6: 'from-orange-400 to-orange-500',
  7: 'from-orange-500 to-red-500',
  8: 'from-red-400 to-red-500',
  9: 'from-red-500 to-pink-500',
  10: 'from-pink-500 to-purple-600'
}

export default function IntensitySlider({ value, onChange }) {
  return (
    <div className={`bg-gradient-to-r ${INTENSITY_COLORS[value]} p-1 rounded-2xl`}>
      <div className="bg-white rounded-xl p-4">
        <label className="flex items-center justify-between text-sm font-medium text-gray-700 mb-3">
          <span className="flex items-center gap-2">
            <FireIcon className="w-4 h-4 text-orange-500" />
            Intensity Level
          </span>
          <span className={`px-3 py-1 rounded-full text-white font-bold bg-gradient-to-r ${INTENSITY_COLORS[value]}`}>
            {value}/10 - {INTENSITY_LABELS[value]}
          </span>
        </label>

        <input
          type="range"
          min="1"
          max="10"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
        />

        <div className="flex justify-between text-xs mt-3">
          <span className="flex items-center gap-1 text-green-600 font-medium">
            <span>🌿</span> Gentle thrills
          </span>
          <span className="flex items-center gap-1 text-orange-600 font-medium">
            <span>💪</span> Heart-pounding
          </span>
          <span className="flex items-center gap-1 text-red-600 font-medium">
            <span>🔥</span> Bucket list
          </span>
        </div>
      </div>
    </div>
  )
}
