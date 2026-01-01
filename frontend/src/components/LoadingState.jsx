import { SearchIcon } from './Icons'

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 animate-pulse overflow-hidden">
      <div className="h-1.5 bg-gray-200 -mx-6 -mt-6 mb-6" />
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-14 h-14 bg-gray-200 rounded-2xl" />
        <div className="flex-1 space-y-2">
          <div className="h-5 bg-gray-200 rounded-lg w-3/4" />
          <div className="h-4 bg-gray-100 rounded w-1/2" />
        </div>
      </div>

      {/* Description */}
      <div className="space-y-2 mb-5">
        <div className="h-4 bg-gray-100 rounded w-full" />
        <div className="h-4 bg-gray-100 rounded w-5/6" />
        <div className="h-4 bg-gray-100 rounded w-4/6" />
      </div>

      {/* Meta badges */}
      <div className="flex gap-3 mb-5">
        <div className="h-8 bg-gray-100 rounded-lg w-28" />
        <div className="h-8 bg-gray-100 rounded-lg w-24" />
      </div>

      {/* CTA */}
      <div className="pt-4 border-t border-gray-100">
        <div className="h-10 bg-gray-200 rounded-xl w-32" />
      </div>
    </div>
  )
}

export default function LoadingState() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 bg-orange-50 px-4 py-3 rounded-xl border border-orange-200">
        <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
          <SearchIcon className="w-4 h-4 text-white animate-pulse" />
        </div>
        <div>
          <span className="text-orange-700 font-medium">Searching for adventures...</span>
          <div className="text-orange-500 text-sm">Finding the best experiences near you</div>
        </div>
      </div>
      <div className="grid gap-4">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  )
}
