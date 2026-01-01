import { CalendarIcon, RefreshIcon } from './Icons'

const DAYS_OF_WEEK = [
  { id: 'monday', label: 'Mondays' },
  { id: 'tuesday', label: 'Tuesdays' },
  { id: 'wednesday', label: 'Wednesdays' },
  { id: 'thursday', label: 'Thursdays' },
  { id: 'friday', label: 'Fridays' },
  { id: 'saturday', label: 'Saturdays' },
  { id: 'sunday', label: 'Sundays' },
]

export default function SchedulePicker({ mode, date, dayOfWeek, onModeChange, onDateChange, onDayChange }) {
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
        <CalendarIcon className="w-4 h-4 text-orange-500" />
        Schedule
      </label>

      {/* Mode toggle */}
      <div className="flex gap-2 mb-3">
        <button
          type="button"
          onClick={() => onModeChange('date')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
            mode === 'date'
              ? 'bg-blue-800 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <CalendarIcon className="w-4 h-4" />
          Specific Date
        </button>
        <button
          type="button"
          onClick={() => onModeChange('recurring')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
            mode === 'recurring'
              ? 'bg-blue-800 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <RefreshIcon className="w-4 h-4" />
          Recurring Day
        </button>
      </div>

      {/* Date picker */}
      {mode === 'date' && (
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <CalendarIcon className="w-4 h-4 text-blue-600" />
          </div>
          <input
            type="date"
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full pl-16 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
          />
        </div>
      )}

      {/* Day of week dropdown */}
      {mode === 'recurring' && (
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <RefreshIcon className="w-4 h-4 text-blue-600" />
          </div>
          <select
            value={dayOfWeek}
            onChange={(e) => onDayChange(e.target.value)}
            className="w-full pl-16 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white transition-all appearance-none cursor-pointer"
          >
            <option value="">Select a day...</option>
            {DAYS_OF_WEEK.map(day => (
              <option key={day.id} value={day.id}>
                {day.label}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  )
}
