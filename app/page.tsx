"use client";
import { useState } from "react";
 export default function Home(){
  const [city, setcity] = useState("");
  const [weather, setweather] = useState<any>(null);
  const [loading, setloading] = useState(false);
  const [error, seterror] = useState<string | null>(null);


  const getLocation = () => {
    setloading(true);
    navigator.geolocation.getCurrentPosition(async (position) => {
      const {latitude, longitude} = position.coords;
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`);
      const data = await res.json();
      setweather(data);
      setcity(data.name);
      setloading(false);
    });
  }

const getWeather = async () => {
  if (!city) return;
  setloading(true);
  seterror(null);

  try{
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`);
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      setweather(data);
  } catch {
    seterror("City not found, try again");
  }
  setloading(false);
};

  return (
    <main className="min-h-screen bg-gradient-to-br from-bleu-900 via-bleu-800 to-indigo-900 flex items-center justify-center p-4 ">
      <div className="w-full max-w-md">
        {/*title*/}
        <h1 className="text-4xl font-black text-white text-center mb-8">🌤️ Weather App
</h1>
        {/*input*/}
        <div className="flex gap-3 mb-4">
      <input
      className="flex-1 bg-white/20 backdrop-blur text-white placeholder-white/60 rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-white/50 "
      placeholder="Enter city name"
      value={city}
      onChange={(e) => setcity(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && getWeather()}
      />
      <button 
      onClick={getWeather}
      className="bg-white text-blue-800 font-bold px-6 py-3 rounded-2xl hover:bg-blue-50 transition">
        Search</button>
      <button
        onClick={getLocation}
        className="bg-white/20 text-white font-bold px-4 py-3 rounded-2xl hover:bg-white/30 transition"
      >
        📍
      </button>
      </div>
      {/*error ?*/}
      {error && (
        <div className="bg-red-500 text-red text-center p-3 rounded-2xl mb-4">{error}</div>
      )}
      {loading && (
          <div className="text-center text-white">
            <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        )}

      {/*works*/}
      {weather && !loading &&(
        <div className="bg-white/20 backdrop-blur text-white rounded-2xl p-5">
          <div className="text-center mb-6">
            {/*infoss*/}

            <h2 className="text-3xl font-black">{weather.name}, {weather.sys.country}</h2>
            {/*icons*/}
            <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
            className="mx-auto w-20 h-20"/>

            {/*temperature*/}
            <p className="text-6xl font-black">
              {Math.round(weather.main.temp)}°C
            </p>

            {/*desc*/}
            <p className="text-xl capitalize text-white/80 mt-2">{weather.weather[0].description}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white/10 rounded-2xl p-4 text-center">
            <p className="text-white/60 text-xs mb-1">Feels like
            </p>
            <p className="text-white font-bold">{Math.round(weather.main.feels_like)}°C</p>
            </div>
             <div className="bg-white/10 rounded-2xl p-4 text-center">
            <p className="text-white/60 text-xs mb-1">Feels like
            </p>

            <p className="text-white font-bold">{weather.main.humidity}%</p>
            </div>
             <div className="bg-white/10 rounded-2xl p-4 text-center">
                <p className="text-white/60 text-xs mb-1">Wind</p>
                <p className="text-white font-bold">{weather.wind.speed} m/s</p>
          </div>
          </div>
          </div>
      )}
      </div>
    </main>
  );  
}