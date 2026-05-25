import axios from "axios";

// Note: In production, use environment variables for API key
// For now, we'll use a placeholder that should be set by the user
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || "demo";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export interface CurrentWeatherData {
  name: string;
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
  }>;
  wind: {
    speed: number;
  };
  visibility: number;
  clouds: {
    all: number;
  };
}

export interface ForecastData {
  list: Array<{
    dt: number;
    main: {
      temp: number;
      temp_min: number;
      temp_max: number;
      humidity: number;
      pressure: number;
    };
    weather: Array<{
      id: number;
      main: string;
      description: string;
    }>;
    wind: {
      speed: number;
    };
    visibility: number;
    clouds: {
      all: number;
    };
  }>;
}

// Météo actuelle par ville
export const getCurrentWeather = (city: string) =>
  axios.get<CurrentWeatherData>(`${BASE_URL}/weather`, {
    params: {
      q: city,
      appid: API_KEY,
      units: "metric", // Celsius
      lang: "fr", // Français
    },
  });

// Prévisions 5 jours
export const getForecast = (city: string) =>
  axios.get<ForecastData>(`${BASE_URL}/forecast`, {
    params: {
      q: city,
      appid: API_KEY,
      units: "metric",
      lang: "fr",
      cnt: 40, // 8 prévisions/jour × 5 jours
    },
  });
