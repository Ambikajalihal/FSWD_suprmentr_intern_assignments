import React, { useState } from "react";
import "./App.css";

function App() {

const [city, setCity] = useState("");
const [weather, setWeather] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const apiKey = "8008105e83b6f409053ad79b628d82ab";

const getWeather = async () => {
if (city === "") return;

setLoading(true);
setError("");
setWeather(null);

try {
const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`
);

if (!response.ok) {
throw new Error("City not found");
}

const data = await response.json();
setWeather(data);

} catch (err) {
console.log(err);
setError("City not found or API issue");
}
setLoading(false);
};

return (
<div className="container">

<h1>Weather Dashboard</h1>

<input
type="text"
placeholder="Enter city"
value={city}
onChange={(e) => setCity(e.target.value)}
/>

<button onClick={getWeather}>Search</button>

{/* Loading */}
{loading && <p>Loading...</p>}

{/* Error */}
{error && <p className="error">{error}</p>}

{/* Weather Data */}
{weather && (
<div className="card">
<h2>{weather.name}</h2>
<p>🌡 Temp: {weather.main.temp}°C</p>
<p>🌥 Condition: {weather.weather[0].main}</p>
<p>💧 Humidity: {weather.main.humidity}%</p>
</div>
)}

</div>
);
}

export default App;