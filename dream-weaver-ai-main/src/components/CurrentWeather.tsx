import { Droplets, Wind, Thermometer, Eye, Gauge, Sun } from 'lucide-react';

interface CurrentWeatherProps {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  isDay: boolean;
  pressure: number;
  uvIndex: number;
  locationName: string;
  getWeatherDescription: (code: number) => string;
  getWeatherIcon: (code: number, isDay: boolean) => string;
}

export const CurrentWeather = ({
  temperature,
  feelsLike,
  humidity,
  windSpeed,
  weatherCode,
  isDay,
  pressure,
  uvIndex,
  locationName,
  getWeatherDescription,
  getWeatherIcon,
}: CurrentWeatherProps) => {
  const weatherDetails = [
    { icon: Thermometer, label: 'Feels Like', value: `${Math.round(feelsLike)}°` },
    { icon: Droplets, label: 'Humidity', value: `${humidity}%` },
    { icon: Wind, label: 'Wind', value: `${Math.round(windSpeed)} km/h` },
    { icon: Gauge, label: 'Pressure', value: `${Math.round(pressure)} hPa` },
    { icon: Sun, label: 'UV Index', value: uvIndex.toFixed(1) },
  ];

  return (
    <div className="glass rounded-2xl border border-border/30 p-6 md:p-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        {/* Main Temperature */}
        <div className="flex items-center gap-4">
          <span className="text-7xl md:text-8xl">
            {getWeatherIcon(weatherCode, isDay)}
          </span>
          <div>
            <h2 className="text-5xl md:text-6xl font-bold text-gradient">
              {Math.round(temperature)}°
            </h2>
            <p className="text-lg text-muted-foreground mt-1">
              {getWeatherDescription(weatherCode)}
            </p>
            <p className="text-sm text-primary mt-1">{locationName}</p>
          </div>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {weatherDetails.map((detail) => (
            <div
              key={detail.label}
              className="bg-muted/30 rounded-xl p-3 flex items-center gap-3"
            >
              <detail.icon className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">{detail.label}</p>
                <p className="text-sm font-medium">{detail.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
