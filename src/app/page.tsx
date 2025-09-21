"use client";
import { useState } from "react";
import { getPosts, WeatherData } from "@/lib/data";

export default function Weather() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [error, setError] = useState("");

    async function handleSearch() {
        if (!city) return;
        try {
            const data = await getPosts(city);
            setWeather(data);
            setError("");
        } catch (err: any) {
            setError(err.message);
            setWeather(null);
        }
    }

    return (
        <div className="min-h-screen w-full bg-amber-400 flex flex-col items-center justify-center gap-4 p-4">
            <input
                className="border-4 border-black rounded-xl p-2"
                value={city}
                placeholder="Enter city name"
                onChange={(e) => setCity(e.target.value)}
            />
            <button
                className="px-4 py-2 bg-black text-white rounded-lg"
                onClick={handleSearch}
            >
                Search
            </button>

            {error && <p className="text-red-600">{error}</p>}

            {/* BURAYA YAPIŞTIR */}
            {weather && (
                <div className="mt-4 text-center">
                    <h2 className="text-2xl font-bold">{weather.name}</h2>
                    <p>Temperature: {weather.main.temp}°C</p>
                    <p>Humidity: {weather.main.humidity}%</p>
                    <p>Description: {weather.weather[0].description}</p>
                </div>
            )}
        </div>
    );
}
