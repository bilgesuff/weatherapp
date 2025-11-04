import React, { useState } from 'react'
import "./subheader.css"
const SubHeader = ({weather}) => {
    
  return (
    <div className='box3'>
      
      <div className="weatherGrid">
        {weather?.days?.map((day, index) => (
          <div key={index} className="weatherCard">
            <h3>{day.datetime}</h3>
            <p>🌡️ Sıcaklık: {day.temp} °C</p>
            <p>💧 Nem: {day.humidity}%</p>
            <p>💨 Rüzgar: {day.windspeed} km/s</p>
          </div>
        ))}
      </div>
      
    </div>
  )
}

export default SubHeader
