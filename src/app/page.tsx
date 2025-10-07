"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { airlines } from "@/data/cards";
import CloudsBackground from "@/components/CloudsBackground";

export default function Home() {
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const router = useRouter();

  const handleSearch = (value: string) => {
    setSearch(value);
    if (value.length > 0) {
      const filtered = airlines.filter((airline) =>
        airline.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  };

  const handleSubmit = (airline?: string) => {
    const searchValue = airline || search;
    if (searchValue) {
      router.push(`/results?airline=${encodeURIComponent(searchValue)}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-pink-200 via-purple-200 to-cyan-200 dark:from-purple-900 dark:via-pink-900 dark:to-indigo-900 relative">
      <CloudsBackground />
      <main className="w-full max-w-2xl space-y-8 relative z-10">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-pink-300 dark:to-cyan-300">
            ✨ PointsPal ✨
          </h1>
          <p className="text-xl text-purple-700 dark:text-purple-200 font-medium">
            Find the best credit card for your airline 🎉
          </p>
        </div>

        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 space-y-4 border-4 border-purple-300 dark:border-purple-600">
          <div className="space-y-2">
            <label
              htmlFor="airline-search"
              className="text-sm font-bold text-purple-700 dark:text-purple-300"
            >
              ✈️ Search for an airline
            </label>
            <div className="relative">
              <Input
                id="airline-search"
                type="text"
                placeholder="e.g., United, Delta, Southwest..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSubmit();
                  }
                }}
                className="text-lg py-6"
              />
              {suggestions.length > 0 && (
                <div className="absolute z-10 w-full mt-2 bg-white dark:bg-gray-800 border-2 border-purple-300 dark:border-purple-600 rounded-xl shadow-xl">
                  {suggestions.map((airline) => (
                    <button
                      key={airline}
                      onClick={() => {
                        setSearch(airline);
                        setSuggestions([]);
                        handleSubmit(airline);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 dark:hover:from-purple-800 dark:hover:to-pink-800 transition-all font-medium"
                    >
                      {airline}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <Button
            onClick={() => handleSubmit()}
            className="w-full text-lg py-6 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 hover:from-purple-600 hover:via-pink-600 hover:to-blue-600 text-white font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            size="lg"
          >
            🎯 Find Best Cards 🎯
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {airlines.slice(0, 8).map((airline, index) => (
            <button
              key={airline}
              onClick={() => handleSubmit(airline)}
              className="p-4 bg-gradient-to-br from-white to-purple-50 dark:from-gray-800 dark:to-purple-900 rounded-xl shadow-md hover:shadow-xl transition-all text-sm font-bold text-purple-700 dark:text-purple-200 border-2 border-purple-200 dark:border-purple-700 hover:scale-105 transform"
            >
              {airline}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
