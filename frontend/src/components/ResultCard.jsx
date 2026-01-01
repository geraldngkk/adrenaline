import { LocationIcon, CarIcon, CurrencyIcon, ExternalLinkIcon, PhoneIcon, GlobeIcon } from './Icons'

export default function ResultCard({ result, index }) {
  const { emoji, title, description, location, distanceKm, priceRange, nextStep } = result

  const renderNextStep = () => {
    switch (nextStep.type) {
      case 'link':
        return (
          <a
            href={nextStep.value}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium hover:from-orange-600 hover:to-orange-700 transition-all shadow-md hover:shadow-lg"
          >
            <ExternalLinkIcon className="w-4 h-4" />
            Book Now
          </a>
        )
      case 'phone':
        return (
          <a
            href={`tel:${nextStep.value}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-800 text-white rounded-xl font-medium hover:bg-blue-900 transition-all shadow-md"
          >
            <PhoneIcon className="w-4 h-4" />
            {nextStep.value}
          </a>
        )
      case 'website':
        return (
          <div className="flex items-center gap-2 text-gray-600 bg-gray-100 px-4 py-2.5 rounded-xl">
            <GlobeIcon className="w-4 h-4 text-gray-500" />
            <span className="text-sm">{nextStep.value}</span>
          </div>
        )
      case 'inquiry':
      default:
        return (
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <GlobeIcon className="w-4 h-4" />
            {nextStep.value}
          </div>
        )
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group">
      {/* Colored top bar based on index */}
      <div className={`h-1.5 ${
        index === 0 ? 'bg-gradient-to-r from-orange-500 to-pink-500' :
        index === 1 ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
        index === 2 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
        index === 3 ? 'bg-gradient-to-r from-purple-500 to-indigo-500' :
        'bg-gradient-to-r from-gray-400 to-gray-500'
      }`} />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
            {emoji}
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
              {title}
            </h3>
            <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
              <LocationIcon className="w-4 h-4" />
              {location}
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-5 leading-relaxed">
          {description}
        </p>

        {/* Meta badges */}
        <div className="flex flex-wrap gap-3 mb-5">
          <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-sm font-medium">
            <CarIcon className="w-4 h-4" />
            {distanceKm} km away
          </div>
          <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-lg text-sm font-medium">
            <CurrencyIcon className="w-4 h-4" />
            {priceRange}
          </div>
        </div>

        {/* CTA */}
        <div className="pt-4 border-t border-gray-100">
          {renderNextStep()}
        </div>
      </div>
    </div>
  )
}
