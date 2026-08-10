import { useEffect, useState } from "react";
import axios from "axios";
import "../Styles/Home.css";

const API_KEY = "865b080853ec42e385f4c9646413fb61"; // Replace with your OpenWeatherMap API key

export default function Home() {

    const cities = [
        "Tokyo",
        "Kyoto",
        "Osaka",
        "Nagoya",
        "Yokohama",
    ];

    // Selected city
    const [city, setCity] = useState("Tokyo");

    // Weather Data
    const [weather, setWeather] = useState(null);

    // Temperature Unit
    const [unit, setUnit] = useState(() => {

        return localStorage.getItem("unit") || "metric";

    });

    // Save into local storage
    useEffect(() => {

        localStorage.setItem("unit", unit);

    }, [unit]);



    // Fetch Weather

    useEffect(() => {

        async function fetchWeather() {

            try {

                const response = await axios.get(

                    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`

                );

                setWeather(response.data);

            }

            catch (error) {

                console.log(error);

            }

        }

        fetchWeather();

    }, [city, unit]);



    return (
        <div className="home">
            <h1>Weather Dashboard</h1>
            <div className="controls">
                <label htmlFor="city">Select City</label>

                <select
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                >

                    {cities.map((c) => (
                        <option key={c}>{c}</option>
                    ))}
                </select>
            </div>



            <div className="controls">
                <button
                    onClick={() =>
                        setUnit(unit === "metric" ? "imperial" : "metric")
                    }

                >
                    Switch to {unit === "metric" ? "Fahrenheit" : "Celsius"}

                </button>

            </div>



            {weather && (
                <div className="weather-card">
                    <h2>{weather.name}</h2>
                    <h3>
                        {weather.main.temp}

                        {unit === "metric" ? "°C" : "°F"}

                    </h3>

                    <p>
                        <strong>Humidity:</strong>
                        {" "}
                        {weather.main.humidity}%
                    </p>

                    <p>
                        <strong>Condition:</strong>
                        {" "}
                        {weather.weather[0].main}
                    </p>

                </div>
            )}
        </div>
    );
}