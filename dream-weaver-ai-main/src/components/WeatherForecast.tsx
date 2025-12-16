interface ForecastDay {
  date: string;
  maxTemp: number;
  minTemp: number;
  weatherCode: number;
  precipitation: number;
}

interface WeatherForecastProps {
  forecast: ForecastDay[];
  getWeatherIcon: (code: number, isDay: boolean) => string;
}

export const WeatherForecast = ({ forecast, getWeatherIcon }: WeatherForecastProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    }

    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="glass rounded-2xl border border-border/30 p-6 animate-slide-up">
      <h3 className="text-lg font-semibold mb-4 text-gradient">5-Day Forecast</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {forecast.map((day) => (
          <div
            key={day.date}
            className="bg-muted/30 rounded-xl p-4 text-center hover:bg-muted/50 transition-colors"
          >
            <p className="text-sm text-muted-foreground mb-2">{formatDate(day.date)}</p>
            <span className="text-3xl block mb-2">{getWeatherIcon(day.weatherCode, true)}</span>
            <div className="flex justify-center items-center gap-2">
              <span className="text-sm font-medium">{Math.round(day.maxTemp)}°</span>
              <span className="text-xs text-muted-foreground">{Math.round(day.minTemp)}°</span>
            </div>
            {day.precipitation > 0 && (
              <p className="text-xs text-primary mt-1">💧 {day.precipitation.toFixed(1)}mm</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
