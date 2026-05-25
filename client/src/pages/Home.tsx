/**
 * Home Page - MétéoApp
 * Design: Cinematic Gradient Elegance
 * - Dynamic gradient background based on weather
 * - Glassmorphism components
 * - Smooth transitions and animations
 */

import { useState, useEffect } from "react";
import SearchBar from "@/components/SearchBar";
import WeatherCard from "@/components/WeatherCard";
import ForecastCard from "@/components/ForecastCard";
import { getCurrentWeather, getForecast } from "@/services/weatherApi";
import { CurrentWeatherData, ForecastData } from "@/services/weatherApi";
import { AlertCircle, Loader2 } from "lucide-react";

export default function Home() {
  const [weather, setWeather] = useState<CurrentWeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Dynamic background gradient based on weather
  const getBackgroundGradient = (weatherCode?: number): string => {
    if (!weatherCode) return "from-blue-900 via-indigo-900 to-purple-900";

    // Thunderstorm
    if (weatherCode >= 200 && weatherCode < 300)
      return "from-slate-800 via-slate-900 to-slate-950";

    // Drizzle
    if (weatherCode >= 300 && weatherCode < 400)
      return "from-slate-700 via-slate-800 to-slate-900";

    // Rain
    if (weatherCode >= 500 && weatherCode < 600)
      return "from-slate-700 via-blue-900 to-slate-900";

    // Snow
    if (weatherCode >= 600 && weatherCode < 700)
      return "from-blue-300 via-blue-500 to-blue-700";

    // Mist/Fog
    if (weatherCode >= 700 && weatherCode < 800)
      return "from-gray-600 via-gray-700 to-gray-900";

    // Clear sky
    if (weatherCode === 800)
      return "from-orange-400 via-pink-500 to-blue-600";

    // Few clouds
    if (weatherCode === 801)
      return "from-blue-400 via-blue-500 to-indigo-700";

    // Scattered clouds
    if (weatherCode === 802)
      return "from-blue-500 via-indigo-600 to-indigo-800";

    // Overcast
    return "from-slate-600 via-slate-700 to-slate-900";
  };

  const handleSearch = async (city: string) => {
    setError("");
    setLoading(true);
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city),
      ]);
      setWeather(weatherRes.data);
      setForecast(forecastRes.data);
    } catch (err: any) {
      if (err.response?.status === 404) {
        setError("🌍 Ville introuvable. Vérifiez l'orthographe.");
      } else if (err.response?.status === 401) {
        setError("🔑 Clé API invalide. Vérifiez votre configuration.");
      } else {
        setError("⚠️ Erreur réseau. Réessayez.");
      }
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const bgCode = weather?.weather[0]?.id;
  const backgroundGradient = getBackgroundGradient(bgCode);

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${backgroundGradient} transition-all duration-1000 relative overflow-hidden`}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-4 py-12 flex flex-col items-center gap-8 min-h-screen">
        {/* Header */}
        <div className="text-center mb-4 animate-in fade-in duration-500">
          <h1 className="text-5xl font-bold text-white mb-2 font-display">
            🌤️ MétéoApp
          </h1>
          <p className="text-white/70 text-base">
            Météo en temps réel partout dans le monde
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} loading={loading} />

        {/* Error Message */}
        {error && (
          <div className="w-full max-w-2xl animate-in fade-in duration-300">
            <div className="bg-red-500/20 backdrop-blur-md border border-red-400/30 text-red-200 px-5 py-3 rounded-2xl text-sm flex items-center gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {error}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex gap-2 mt-8 animate-in fade-in duration-300">
            {[0, 150, 300].map((delay) => (
              <div
                key={delay}
                className="w-3 h-3 bg-white rounded-full animate-bounce"
                style={{ animationDelay: `${delay}ms` }}
              />
            ))}
          </div>
        )}

        {/* Weather Display */}
        {weather && !loading && (
          <>
            <WeatherCard data={weather} />
            {forecast && <ForecastCard data={forecast} />}
          </>
        )}

        {/* Empty State */}
        {!weather && !loading && !error && (
          <div className="text-center text-white/50 mt-16 animate-in fade-in duration-500 delay-300">
            <p className="text-7xl mb-6">🌍</p>
            <p className="text-lg font-medium mb-2">
              Recherche une ville pour voir la météo
            </p>
            <p className="text-sm">
              Exemples : Paris, Ouagadougou, Dakar, New York, Tokyo
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
