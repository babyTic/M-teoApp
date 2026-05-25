/**
 * WeatherIcon Component
 * Design: Cinematic Gradient Elegance
 * - Large, expressive emoji icons
 * - Responsive sizing with drop shadow
 */

interface WeatherIconProps {
  code: number;
  size?: "text-2xl" | "text-4xl" | "text-5xl" | "text-6xl" | "text-7xl" | "text-8xl";
}

export default function WeatherIcon({ code, size = "text-6xl" }: WeatherIconProps) {
  const getIcon = (code: number): string => {
    if (code >= 200 && code < 300) return "⛈️"; // Orage
    if (code >= 300 && code < 400) return "🌦️"; // Bruine
    if (code >= 500 && code < 600) return "🌧️"; // Pluie
    if (code >= 600 && code < 700) return "❄️"; // Neige
    if (code >= 700 && code < 800) return "🌫️"; // Brouillard
    if (code === 800) return "☀️"; // Ciel dégagé
    if (code === 801) return "🌤️"; // Peu nuageux
    if (code === 802) return "⛅"; // Partiellement nuageux
    if (code >= 803) return "☁️"; // Nuageux
    return "🌡️";
  };

  return (
    <span className={`${size} drop-shadow-lg inline-block`}>
      {getIcon(code)}
    </span>
  );
}
