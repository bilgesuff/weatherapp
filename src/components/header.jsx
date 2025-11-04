import React from "react";
import "./header.css";
import { TbTemperatureCelsius } from "react-icons/tb";
import { TbTemperatureFahrenheit } from "react-icons/tb";
import { IoIosSunny } from "react-icons/io";

const Header = () => {
  return (
    <div className="box">
      <div className="header">
        <IoIosSunny />
        <h3>SkyCast </h3>
      </div>
      <div className="icons">
        <TbTemperatureCelsius />
        <TbTemperatureFahrenheit />
      </div>
    </div>
  );
};

export default Header;
