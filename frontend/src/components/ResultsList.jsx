import ResultCard from './ResultCard'
import EmptyState from './EmptyState'
import LoadingState from './LoadingState'

export default function ResultsList({ results, isLoading, hasSearched, cityName }) {
  if (isLoading) {
    return <LoadingState />
  }

  if (!hasSearched) {
    return null
  }

  if (results.length === 0) {
    return <EmptyState cityName={cityName} />
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900">
        Found {results.length} adventure{results.length !== 1 ? 's' : ''} near {cityName}
      </h2>
      <div className="grid gap-4">
        {results.map((result, index) => (
          <ResultCard key={index} result={result} index={index} />
        ))}
      </div>
    </div>
  )
}
