/**
 * ForecastCard Component
 * Design: Cinematic Gradient Elegance
 * - 5-day forecast grid layout
 * - Glassmorphism cards with hover effects
 * - Smooth animations and transitions
 */

import WeatherIcon from "./WeatherIcon";
import { ForecastData } from "@/services/weatherApi";
import { ChevronRight } from "lucide-react";
import { useState } from "react";

interface ForecastCardProps {
  data: ForecastData;
}

export default function ForecastCard({ data }: ForecastCardProps) {
  const [scrollPosition, setScrollPosition] = useState(0);

  // Group by day - take 1 forecast per day (noon)
  const daily = data.list.reduce(
    (acc, item) => {
      const date = new Date(item.dt * 1000).toLocaleDateString("fr-FR", {
        weekday: "short",
        day: "numeric",
      });
      const hour = new Date(item.dt * 1000).getHours();
      if (!acc[date] && hour >= 11 && hour <= 14) {
        acc[date] = item;
      }
      return acc;
    },
    {} as Record<string, (typeof data.list)[0]>
  );

  const days = Object.entries(daily).slice(0, 5);

  // Get hourly forecast for today
  const today = new Date();
  const todayString = today.toDateString();
  const todayForecasts = data.list.filter((item) => {
    const itemDate = new Date(item.dt * 1000);
    return itemDate.toDateString() === todayString;
  });

  // Group hourly by period
  const morningForecast = todayForecasts.find((item) => {
    const hour = new Date(item.dt * 1000).getHours();
    return hour >= 6 && hour < 12;
  });

  const afternoonForecast = todayForecasts.find((item) => {
    const hour = new Date(item.dt * 1000).getHours();
    return hour >= 12 && hour < 18;
  });

  const eveningForecast = todayForecasts.find((item) => {
    const hour = new Date(item.dt * 1000).getHours();
    return hour >= 18 && hour < 24;
  });

  const hourlyPeriods = [
    { label: "Matin", forecast: morningForecast },
    { label: "Après-midi", forecast: afternoonForecast },
    { label: "Soir", forecast: eveningForecast },
  ].filter((p) => p.forecast);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500 delay-100">
      {/* Daily Forecast */}
      <div>
        <h3 className="text-white/70 text-sm uppercase tracking-widest mb-4 font-semibold">
          Prévisions 5 jours
        </h3>
        <div className="grid grid-cols-5 gap-3">
          {days.map(([date, item]) => (
            <div
              key={date}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center text-white hover:bg-white/15 transition-all duration-200 transform hover:scale-105 cursor-pointer group"
            >
              <p className="text-xs text-white/60 mb-2 capitalize font-medium">
                {date}
              </p>
              <div className="flex justify-center mb-2">
                <WeatherIcon code={item.weather[0].id} size="text-2xl" />
              </div>
              <p className="font-bold text-lg">
                {Math.round(item.main.temp)}°
              </p>
              <p className="text-xs text-white/50">
                {Math.round(item.main.temp_min)}° - {Math.round(item.main.temp_max)}°
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Hourly Periods */}
      {hourlyPeriods.length > 0 && (
        <div>
          <h3 className="text-white/70 text-sm uppercase tracking-widest mb-4 font-semibold">
            Prévisions par période
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {hourlyPeriods.map(({ label, forecast }) => (
              <div
                key={label}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center text-white hover:bg-white/15 transition-all duration-200"
              >
                <p className="text-xs text-white/60 mb-3 font-medium">{label}</p>
                <div className="flex justify-center mb-3">
                  <WeatherIcon code={forecast!.weather[0].id} size="text-4xl" />
                </div>
                <p className="font-bold text-2xl">
                  {Math.round(forecast!.main.temp)}°
                </p>
                <p className="text-xs text-white/50 mt-1">
                  {forecast!.weather[0].description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
