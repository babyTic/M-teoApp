/**
 * WeatherCard Component
 * Design: Cinematic Gradient Elegance
 * - Large temperature display with Playfair Display font
 * - Glassmorphism card with semi-transparent background
 * - Grid layout for weather details
 * - Smooth animations and transitions
 */

import WeatherIcon from "./WeatherIcon";
import { CurrentWeatherData } from "@/services/weatherApi";
import { Cloud, Droplets, Eye, Gauge, Wind, Sun, Moon } from "lucide-react";

interface WeatherCardProps {
  data: CurrentWeatherData;
}

export default function WeatherCard({ data }: WeatherCardProps) {
  const {
    name,
    sys: { country, sunrise, sunset },
    main: { temp, feels_like, humidity, pressure },
    weather: [{ description, id }],
    wind: { speed },
    visibility,
    clouds: { all: cloudiness },
  } = data;

  const formatTime = (unix: number): string =>
    new Date(unix * 1000).toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });

  const formatDate = (): string =>
    new Date().toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });

  const detailsGrid = [
    { label: "Humidité", value: `${humidity}%`, icon: Droplets },
    { label: "Pression", value: `${pressure} hPa`, icon: Gauge },
    { label: "Vent", value: `${Math.round(speed)} km/h`, icon: Wind },
    { label: "Visibilité", value: `${(visibility / 1000).toFixed(1)} km`, icon: Eye },
    { label: "Couverture", value: `${cloudiness}%`, icon: Cloud },
    { label: "Ressenti", value: `${Math.round(feels_like)}°C`, icon: null },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto animate-in fade-in duration-500">
      {/* Main Card */}
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 text-white shadow-2xl">
        {/* Header: City + Icon */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-4xl font-bold font-display mb-2">{name}</h2>
            <p className="text-white/70 text-sm">
              {country} • {formatDate()}
            </p>
          </div>
          <WeatherIcon code={id} size="text-7xl" />
        </div>

        {/* Temperature Section */}
        <div className="text-center my-8 py-6 border-y border-white/10">
          <p className="text-8xl font-thin font-display mb-2">
            {Math.round(temp)}°
          </p>
          <p className="text-white/70 capitalize text-lg mb-2">{description}</p>
          <p className="text-white/50 text-sm">
            Ressenti {Math.round(feels_like)}°C
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3 mt-8 mb-6">
          {detailsGrid.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl px-4 py-3 flex items-center gap-3 hover:bg-white/15 transition-colors duration-200"
            >
              {Icon && <Icon className="w-4 h-4 text-white/60 flex-shrink-0" />}
              <div className="flex-1 min-w-0">
                <p className="text-white/60 text-xs">{label}</p>
                <p className="font-semibold text-sm">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Sunrise/Sunset */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 backdrop-blur-sm border border-orange-400/20 rounded-2xl px-4 py-3 flex items-center gap-3">
            <Sun className="w-5 h-5 text-orange-300" />
            <div>
              <p className="text-white/60 text-xs">Lever du soleil</p>
              <p className="font-semibold text-sm">{formatTime(sunrise)}</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-indigo-500/20 to-indigo-600/10 backdrop-blur-sm border border-indigo-400/20 rounded-2xl px-4 py-3 flex items-center gap-3">
            <Moon className="w-5 h-5 text-indigo-300" />
            <div>
              <p className="text-white/60 text-xs">Coucher du soleil</p>
              <p className="font-semibold text-sm">{formatTime(sunset)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
