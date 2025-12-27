import { useEffect, useState } from "react";
import "./App.css";
import thunder from "./assets/thunder.png";
import rain from "./assets/rain_with_cloud.png";
import sun from "./assets/sun.png";
import tornado from "./assets/tornado.png";

const App = () => {
  const [City, SetCity] = useState("Delhi");
  const [weatherData, setWeatherData] = useState(null);

  const currentDate = new Date();
  const Months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const Month = Months[currentDate.getMonth()];
  const day = currentDate.getDate();
  const year = currentDate.getFullYear();
  const formattedDate = `${Month}, ${day}, ${year}`;

  const API_KEY = "bd67f7277f81cf63f87b873d5353f95d";

  const fetchWeatherData = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${City}&appid=${API_KEY}&units=metric`
      );

      const data = await res.json();
      console.log(data);
      setWeatherData(data);
    } catch (error) {
      console.log("Erroe");
    }
  };

  useEffect(() => {
    fetchWeatherData();
  }, []);

  const handleinput = (e) => {
    SetCity(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeatherData();
    SetCity("");
  };

  const getWeatherimg = (main) => {
    switch (main) {
      case "Mist":
        return thunder;
      case "smoke":
        return rain;
      case "Clear":
        return sun;
      case "smoke":
        return tornado;
      default:
        return sun;
    }
  };

  return (
    <div className="App">
      <div className="container">
        {weatherData ? (
          <>
            <h1 className="container_date">{formattedDate}</h1>
            <div className="weather_date">
              <h2 className="container_city">{weatherData.name}</h2>
              <img
                className="container_img"
                src={getWeatherimg(weatherData?.weather?.[0]?.main)}
                width={180}
                alt="thunder"
              />

              <h2 className="container_degree">{weatherData.main.temp}</h2>
              <h2 className="country_per">{weatherData.weather[0].main}</h2>

              <form className="form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  className="input"
                  placeholder="Enter City Name"
                  onChange={handleinput}
                  value={City}
                />

                <button type="submit">GET</button>
              </form>
            </div>
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default App;
