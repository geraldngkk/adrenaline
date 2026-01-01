import { ChatIcon } from './Icons'

export default function PreferencesInput({ value, onChange }) {
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
        <ChatIcon className="w-4 h-4 text-orange-500" />
        Other Preferences <span className="text-gray-400 font-normal">(optional)</span>
      </label>
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g., prefer morning slots, scenic views, beginner-friendly..."
          rows={2}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-none transition-all"
        />
        <div className="absolute right-3 bottom-3 text-xs text-gray-400">
          {value.length}/200
        </div>
      </div>
    </div>
  )
}
