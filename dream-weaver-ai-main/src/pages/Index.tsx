import { useEffect } from 'react';
import { Cloud, CloudRain } from 'lucide-react';
import { useWeather } from '@/hooks/useWeather';
import { LocationSearch } from '@/components/LocationSearch';
import { CurrentWeather } from '@/components/CurrentWeather';
import { WeatherForecast } from '@/components/WeatherForecast';
import { WeatherSkeleton } from '@/components/WeatherSkeleton';

const Index = () => {
  const {
    weather,
    forecast,
    location,
    loading,
    error,
    searchLocation,
    fetchByLocation,
    fetchByCurrentLocation,
    getWeatherDescription,
    getWeatherIcon,
  } = useWeather();

  useEffect(() => {
    // Try to get user's location on mount
    fetchByCurrentLocation();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 opacity-10">
          <Cloud className="w-32 h-32 text-primary animate-float" />
        </div>
        <div className="absolute top-40 right-20 opacity-10">
          <CloudRain className="w-24 h-24 text-secondary animate-float" style={{ animationDelay: '2s' }} />
        </div>
        <div className="absolute bottom-40 left-1/4 opacity-10">
          <Cloud className="w-20 h-20 text-accent animate-float" style={{ animationDelay: '4s' }} />
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <header className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative">
              <Cloud className="w-10 h-10 md:w-12 md:h-12 text-primary" />
              <div className="absolute inset-0 blur-xl bg-primary/30 animate-pulse-glow" />
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              <span className="text-gradient">SkyPulse</span>
            </h1>
          </div>
          <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto">
            Real-time weather data for any location worldwide
          </p>
        </header>

        {/* Search */}
        <div className="flex justify-center mb-8">
          <LocationSearch
            onSelectLocation={fetchByLocation}
            onUseCurrentLocation={fetchByCurrentLocation}
            searchLocation={searchLocation}
            loading={loading}
          />
        </div>

        {/* Error State */}
        {error && !loading && (
          <div className="glass rounded-2xl border border-destructive/30 p-6 text-center max-w-md mx-auto mb-8 animate-fade-in">
            <p className="text-destructive">{error}</p>
            <p className="text-sm text-muted-foreground mt-2">
              Try searching for a city above
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && <WeatherSkeleton />}

        {/* Weather Content */}
        {!loading && weather && location && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <CurrentWeather
              temperature={weather.temperature}
              feelsLike={weather.feelsLike}
              humidity={weather.humidity}
              windSpeed={weather.windSpeed}
              weatherCode={weather.weatherCode}
              isDay={weather.isDay}
              pressure={weather.pressure}
              uvIndex={weather.uvIndex}
              locationName={`${location.name}${location.country ? `, ${location.country}` : ''}`}
              getWeatherDescription={getWeatherDescription}
              getWeatherIcon={getWeatherIcon}
            />

            {forecast.length > 0 && (
              <WeatherForecast
                forecast={forecast}
                getWeatherIcon={getWeatherIcon}
              />
            )}
          </div>
        )}

        {/* Empty State */}
        {!loading && !weather && !error && (
          <div className="glass rounded-2xl border border-border/30 p-12 text-center max-w-md mx-auto animate-fade-in">
            <Cloud className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No weather data</h3>
            <p className="text-sm text-muted-foreground">
              Search for a city or use your current location to see weather information
            </p>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-12 text-xs text-muted-foreground">
          Powered by Open-Meteo API • Weather data updated in real-time
        </footer>
      </div>
    </div>
  );
};

export default Index;
