import { SparklesIcon, FireIcon } from './Icons'

const ACTIVITIES = [
  { id: 'skydiving', label: 'Skydiving', emoji: '🪂' },
  { id: 'bungee', label: 'Bungee Jumping', emoji: '🦘' },
  { id: 'rock-climbing', label: 'Rock Climbing', emoji: '🧗' },
  { id: 'paragliding', label: 'Paragliding', emoji: '🪂' },
  { id: 'rafting', label: 'White Water Rafting', emoji: '🚣' },
  { id: 'zip-lining', label: 'Zip-lining', emoji: '🏔️' },
  { id: 'canyoning', label: 'Canyoning', emoji: '🏞️' },
  { id: 'base-jumping', label: 'BASE Jumping', emoji: '🦅' },
]

export default function ActivitySelector({ selected, onChange, chooseForMe, onChooseForMeChange }) {
  const toggleActivity = (activityId) => {
    if (selected.includes(activityId)) {
      onChange(selected.filter(id => id !== activityId))
    } else {
      onChange([...selected, activityId])
    }
  }

  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
        <FireIcon className="w-4 h-4 text-orange-500" />
        Activity Type
      </label>

      {/* Choose for me toggle */}
      <button
        type="button"
        onClick={() => onChooseForMeChange(!chooseForMe)}
        className={`mb-4 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
          chooseForMe
            ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-200'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-dashed border-gray-300'
        }`}
      >
        <SparklesIcon className="w-4 h-4" />
        Choose for me
      </button>

      {/* Activity chips - only shown if not "choose for me" */}
      {!chooseForMe && (
        <div className="flex flex-wrap gap-2">
          {ACTIVITIES.map(activity => (
            <button
              key={activity.id}
              type="button"
              onClick={() => toggleActivity(activity.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                selected.includes(activity.id)
                  ? 'bg-blue-800 text-white shadow-md scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200 hover:border-blue-300'
              }`}
            >
              <span className="text-lg">{activity.emoji}</span>
              {activity.label}
            </button>
          ))}
        </div>
      )}

      {chooseForMe && (
        <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl p-4 border border-orange-200">
          <p className="text-sm text-gray-600 flex items-center gap-2">
            <SparklesIcon className="w-4 h-4 text-orange-500" />
            We'll pick the best activities based on your intensity preference below
          </p>
        </div>
      )}
    </div>
  )
}
