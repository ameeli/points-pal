"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { airlines } from "@/data/cards";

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
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="w-full max-w-2xl space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
            Points Optimizer
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Find the best credit card for your airline
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="airline-search"
              className="text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Search for an airline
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
                <div className="absolute z-10 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg">
                  {suggestions.map((airline) => (
                    <button
                      key={airline}
                      onClick={() => {
                        setSearch(airline);
                        setSuggestions([]);
                        handleSubmit(airline);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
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
            className="w-full text-lg py-6"
            size="lg"
          >
            Find Best Cards
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {airlines.slice(0, 8).map((airline) => (
            <button
              key={airline}
              onClick={() => handleSubmit(airline)}
              className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              {airline}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
