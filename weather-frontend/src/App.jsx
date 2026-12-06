import { useEffect, useState } from "react";

import {
  CloudSun,
  Sun,
  Moon,
  Search,
  MapPin,
  Wind,
  Droplets,
  Thermometer,
  History,
  Sparkles,
  ArrowUpRight,
  Compass,
  Cloud,
  CloudRain,
  CloudLightning,
  CloudFog,
  CloudDrizzle,
  Snowflake,

} from "lucide-react";

import { getWeatherByCity } from "./services/weatherService";

import "./App.css";


function WeatherConditionIcon({ condition }) {
  const currentCondition = (condition || "").toLowerCase();

  let Icon = CloudSun;
  let animation = "weather-anim-cloud";

  if (
    currentCondition.includes("thunder") ||
    currentCondition.includes("storm")
  ) {
    Icon = CloudLightning;
    animation = "weather-anim-thunder";
  } else if (
    currentCondition.includes("snow") ||
    currentCondition.includes("sleet") ||
    currentCondition.includes("ice")
  ) {
    Icon = Snowflake;
    animation = "weather-anim-snow";
  } else if (
    currentCondition.includes("rain") ||
    currentCondition.includes("shower")
  ) {
    Icon = CloudRain;
    animation = "weather-anim-rain";
  } else if (
    currentCondition.includes("drizzle")
  ) {
    Icon = CloudDrizzle;
    animation = "weather-anim-rain";
  } else if (
    currentCondition.includes("fog") ||
    currentCondition.includes("mist")
  ) {
    Icon = CloudFog;
    animation = "weather-anim-fog";
  }
  else if (
    currentCondition.includes("partly") ||
    currentCondition.includes("partial")
  ) {
    Icon = CloudSun;
    animation = "weather-anim-partly";
  } else if (currentCondition.includes("overcast")) {
    Icon = Cloud;
    animation = "weather-anim-cloud";
  } else if (
    currentCondition.includes("cloud")
  ) {
    Icon = Cloud;
    animation = "weather-anim-cloud";
  } else if (
    currentCondition.includes("clear") ||
    currentCondition.includes("sun")
  ) {
    Icon = Sun;
    animation = "weather-anim-sun";
  }

  return (
    <div className={`weather-empty-icon ${animation}`}>
      <Icon size={52} strokeWidth={1.5} />
    </div>
  );
}


function App() {
  const [theme, setTheme] = useState("dark");
  const [unit, setUnit] = useState("C");
  const [city, setCity] = useState("");

  // Weather API states
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [recentCities, setRecentCities] = useState(() => {
    const savedCities = localStorage.getItem("recentCities");

    return savedCities ? JSON.parse(savedCities) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "recentCities",
      JSON.stringify(recentCities)
    );
  }, [recentCities]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  const toggleUnit = () => {
    setUnit((current) =>
      current === "C" ? "F" : "C"
    );
  };

  // Convert Celsius into the selected temperature unit
  const convertTemperature = (temperature) => {
    if (temperature == null) return "--";

    const value =
      unit === "F"
        ? (temperature * 9) / 5 + 32
        : temperature;

    return Math.round(value);
  };


  const searchWeather = async (searchCity) => {
    try {
      setLoading(true);
      setError("");

      const data = await getWeatherByCity(searchCity);
      console.log("API weather condition:", data.condition);

      setWeather(data);

      setRecentCities((previousCities) => {
        const updatedCities = [
          data.city,
          ...previousCities.filter(
            (previousCity) =>
              previousCity.toLowerCase() !== data.city.toLowerCase()
          ),
        ];

        return updatedCities.slice(0, 5);
      });

    } catch (err) {
      setWeather(null);
      setError(
        err.message || "Unable to fetch weather. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };


  // Search weather using Spring Boot API
  const handleSearch = (event) => {
    event.preventDefault();

    const searchCity = city.trim();

    if (!searchCity) {
      setError("Please enter a city name.");
      return;
    }

    searchWeather(searchCity);
  };

  return (
    <div className={`app ${theme}`}>
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>

      <header className="topbar">
        <a className="brand" href="/">
          <div className="brand-mark">
            <CloudSun size={25} strokeWidth={1.8} />
          </div>

          <span>
            weatherly<span className="brand-dot">.</span>
          </span>
        </a>

        <div className="header-center">
          <span className="status-indicator"></span>
          <span>Weather, simplified.</span>
        </div>

        <div className="header-actions">
          <button
            className="header-control"
            onClick={toggleUnit}
            aria-label="Toggle temperature unit"
          >
            °{unit}
          </button>

          <button
            className="header-control theme-control"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun size={18} />
            ) : (
              <Moon size={18} />
            )}
          </button>

          <div className="profile-mark">
            <Compass size={19} />
          </div>
        </div>
      </header>

      <main className="dashboard">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="section-label">
              <Sparkles size={14} />
              YOUR PERSONAL WEATHER SPACE
            </div>

            <h1>
              Every day,
              <br />
              <span>in perspective.</span>
            </h1>

            <p className="hero-description">
              A clearer view of the weather around you.
              Search any city and discover what the sky has in store.
            </p>

            <form className="search-box" onSubmit={handleSearch}>
              <MapPin size={19} />

              <input
                type="text"
                placeholder="Enter a city name..."
                value={city}
                onChange={(event) => setCity(event.target.value)}
              />

              <button
                type="submit"
                className="search-button"
                disabled={loading}
              >
                <Search size={17} />
                <span>{loading ? "Searching..." : "Explore"}</span>
              </button>
            </form>

            <div className="search-hint">
              <span className="hint-dot"></span>
              {loading
                ? "Getting the latest weather..."
                : weather
                  ? `Showing weather for ${weather.city}`
                  : "Search for a city to get started"}
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>

            <div className="visual-sun"></div>

            <div className="visual-cloud cloud-back">
              <div></div>
              <div></div>
              <div></div>
            </div>

            <div className="visual-cloud cloud-front">
              <div></div>
              <div></div>
              <div></div>
            </div>

            <div className="visual-star star-one">✦</div>
            <div className="visual-star star-two">✧</div>
            <div className="visual-star star-three">✦</div>

            <div className="visual-caption">
              <span>THE SKY IS YOURS</span>
              <ArrowUpRight size={17} />
            </div>
          </div>
        </section>

        <section className="content-grid">
          <div className="main-weather-card glass-card">
            <div className="panel-heading">
              <div>
                <span className="panel-overline">
                  CURRENT CONDITIONS
                </span>

                <h2>
                  {weather
                    ? weather.city
                    : "Your weather overview"}
                </h2>
              </div>

              <div className="live-label">
                <span></span>
                {loading
                  ? "FETCHING DATA"
                  : weather
                    ? "WEATHER LOADED"
                    : "AWAITING SEARCH"}
              </div>
            </div>

            {error && (
              <div className="weather-error" role="alert">
                {error}
              </div>
            )}

            {loading ? (
              <div className="weather-empty">
                {weather && (
                  <WeatherConditionIcon condition={weather.condition} />
                )}
                <h3>Reading the skies...</h3>

                <p>
                  Please wait while we retrieve the weather information.
                </p>
              </div>
            ) : weather ? (
              <div className="weather-result">
                <div className="weather-empty-icon">
                  <CloudSun size={48} strokeWidth={1.3} />
                </div>

                <h3>
                  {weather.condition}
                </h3>

                <div className="current-temperature">
                  {convertTemperature(weather.temperature)}°{unit}
                </div>

                <p>
                  Feels like{" "}
                  {convertTemperature(weather.feelsLike)}°{unit}
                </p>
              </div>
            ) : (
              <div className="weather-empty">
                <div className="weather-empty-icon">
                  <CloudSun size={48} strokeWidth={1.3} />
                </div>

                <h3>The forecast starts with a place.</h3>

                <p>
                  Choose a city above to see its current temperature,
                  conditions, humidity and wind speed.
                </p>
              </div>
            )}

            <div className="weather-metrics">
              <div className="metric">
                <div className="metric-icon">
                  <Thermometer size={18} />
                </div>

                <div>
                  <span>TEMPERATURE</span>
                  <strong>
                    {weather
                      ? `${convertTemperature(weather.temperature)}°${unit}`
                      : `--°${unit}`}
                  </strong>
                </div>
              </div>

              <div className="metric">
                <div className="metric-icon">
                  <Droplets size={18} />
                </div>

                <div>
                  <span>HUMIDITY</span>
                  <strong>
                    {weather ? `${weather.humidity}%` : "--%"}
                  </strong>
                </div>
              </div>

              <div className="metric">
                <div className="metric-icon">
                  <Wind size={18} />
                </div>

                <div>
                  <span>WIND SPEED</span>
                  <strong>
                    {weather ? `${weather.windSpeed} km/h` : "-- km/h"}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <aside className="side-panel">
            <div className="side-card glass-card">
              <div className="side-card-heading">
                <div className="side-heading-icon">
                  <History size={18} />
                </div>

                <div>
                  <h3>Recent searches</h3>
                  <p>Your weather journey</p>
                </div>
              </div>

              {recentCities.length === 0 ? (
                <div className="side-empty">
                  <Search size={22} />
                  <p>Your searched cities will appear here.</p>
                </div>
              ) : (
                <div className="recent-city-list">
                  {recentCities.map((recentCity) => (
                    <button
                      key={recentCity}
                      className="recent-city"
                      onClick={() => {
                        setCity(recentCity);
                        searchWeather(recentCity);
                      }}
                    >
                      <MapPin size={16} />
                      <span>{recentCity}</span>
                      <ArrowUpRight size={15} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="side-card preferences-card glass-card">
              <div className="side-card-heading">
                <div className="side-heading-icon">
                  <Sparkles size={18} />
                </div>

                <div>
                  <h3>Your preferences</h3>
                  <p>Make it feel like yours</p>
                </div>
              </div>

              <div className="preference-row">
                <span>Temperature unit</span>
                <strong>°{unit}</strong>
              </div>

              <div className="preference-row">
                <span>Appearance</span>
                <strong>
                  {theme === "dark" ? "Dark" : "Light"}
                </strong>
              </div>

              <button
                className="preference-link"
                onClick={toggleTheme}
              >
                Switch appearance
                <ArrowUpRight size={15} />
              </button>
            </div>
          </aside>
        </section>

        <footer className="footer">
          <span>WEATHERLY © 2026</span>
          <span>Thoughtfully designed for every forecast.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
