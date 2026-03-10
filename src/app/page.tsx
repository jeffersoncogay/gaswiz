"use client";

import { useState } from "react";
import { stations } from "../data/stations";
import StationCard from "../components/StationCard";

export default function Home() {
  const [query, setQuery] = useState("");

  const filtered = stations.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="max-w-md mx-auto p-4">
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Fuel Saver Bacolod</h1>
        <button className="text-blue-600">🔗 Share</button>
      </header>

      <div className="bg-yellow-100 text-yellow-800 p-2 rounded mb-4 font-medium">
        🔥 Fuel Promo: Save ₱50 on Seaoil vouchers!
      </div>

      <input
        type="text"
        placeholder="Search station..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-2 mb-4 rounded border border-gray-300"
      />

      <div>
        {filtered.map((station) => (
          <StationCard key={station.id} station={station} />
        ))}
      </div>

      <div className="flex justify-between mt-4">
        <button className="bg-blue-100 text-blue-800 px-4 py-2 rounded font-medium">
          View All Promos
        </button>
        <button className="bg-blue-100 text-blue-800 px-4 py-2 rounded font-medium">
          Share App
        </button>
      </div>
    </div>
  );
}
