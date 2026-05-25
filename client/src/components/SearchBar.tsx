/**
 * SearchBar Component
 * Design: Cinematic Gradient Elegance
 * - Glassmorphism input with backdrop blur
 * - Smooth transitions and focus states
 * - Loading state feedback
 */

import { useState } from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

export default function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [city, setCity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto flex gap-3"
    >
      <div className="flex-1 relative">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Rechercher une ville... (ex: Paris, Ouagadougou)"
          className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/50 rounded-2xl px-5 py-3 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all duration-200"
        />
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold px-6 py-3 rounded-2xl hover:bg-white/30 hover:border-white/40 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "..." : "Chercher"}
      </button>
    </form>
  );
}
