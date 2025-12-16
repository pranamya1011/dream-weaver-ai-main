export const WeatherSkeleton = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Current Weather Skeleton */}
      <div className="glass rounded-2xl border border-border/30 p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-muted/50 rounded-full" />
            <div>
              <div className="h-14 w-32 bg-muted/50 rounded-lg mb-2" />
              <div className="h-5 w-24 bg-muted/50 rounded" />
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-muted/30 rounded-xl p-3 h-16 w-28" />
            ))}
          </div>
        </div>
      </div>

      {/* Forecast Skeleton */}
      <div className="glass rounded-2xl border border-border/30 p-6">
        <div className="h-6 w-32 bg-muted/50 rounded mb-4" />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-muted/30 rounded-xl p-4 h-32" />
          ))}
        </div>
      </div>
    </div>
  );
};
