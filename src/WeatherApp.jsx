import React, { useState } from 'react';

const WeatherApp = () => {
  const [data, setData] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  async function searchWeather() {
    if (!data) return;

    try {
      let res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${data}&appid=98f4113dbf6f2dd8447c6b93fb3aabd8&units=metric`
      );
      let finalRes = await res.json();

      if (finalRes.cod !== 200) {
        setError(finalRes.message);
        setResult(null);
      } else {
        setResult(finalRes);
        setError(null);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setResult(null);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600 p-6">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">🌤️ Weather App</h1>

        <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
          <input
            type="text"
            value={data}
            onChange={(e) => setData(e.target.value)}
            placeholder="Enter city name"
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
          />
          <button
            onClick={searchWeather}
            className="bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 px-6 rounded-lg shadow-md"
          >
            Search
          </button>
        </div>

        <div className="weather-info mt-4">
          {error && (
            <p className="text-red-500 font-medium bg-red-100 border border-red-200 rounded-lg py-2">
              {error}
            </p>
          )}

          {result ? (
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mt-4 shadow-sm text-gray-800 text-left">
              <p className="text-xl font-semibold mb-2">{result.name}</p>
              <p className="capitalize mb-1">
                <strong>Weather:</strong> {result.weather[0].description}
              </p>
              <p className="mb-1">
                <strong>Humidity:</strong> {result.main.humidity}%
              </p>
              <p className="mb-1">
                <strong>Temperature:</strong> {result.main.temp}℃ 
              </p>
              <p>
                <strong>Wind Speed:</strong> {result.wind.speed} m/s
              </p>
            </div>
          ) : (
            !error && (
              <p className="text-gray-500 italic mt-4">
                Enter a city name to see the weather 🌍
              </p>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherApp;

