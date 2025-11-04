import React, { useState } from "react";
import "./searchbutton.css";
import { IoSearch } from "react-icons/io5";

const Searchbutton = ({setWeather}) => {
  //   const apiKey = "a225807dc6fadf1744feaf24b293efd4";
  const [input, setInput] = useState(" ");
  

  const getInput = (e) => {
    setInput(e.target.value);
  };
  const fetchWeather = async () => {
    try {
      const response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input}?unitGroup=metric&key=QQ4HQHL9QXSVGY4MAD4ALRE3Y&contentType=json`
      );

      const data = await response.json();
      console.log(data);
      setWeather(data);
    } catch (error) {
      console.log("Hata:", error);
    }
  };

  return (
    <div className="searchWrapper">
      
      <div className="searchInput">
        <IoSearch className="icon" />
        <input
          type="text"
          placeholder="Şehir ara (örn. Ankara, İstanbul)"
          value={input}
          onChange={getInput}
        />
      </div>

      <button className="searchBtn" type="submit" onClick={fetchWeather}>
        Ara
      </button>

      
    </div>
  );
};

export default Searchbutton;
