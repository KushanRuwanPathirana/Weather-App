import React, { useEffect, useRef, useState } from 'react'
import search_icon from '../assets/search.png'
import clear_icon from '../assets/clear.png'
import cloud_icon from '../assets/cloud.png'
import drizzle_icon from '../assets/drizzle.png'
import rain_icon from '../assets/rain.png'
import snow_icon from '../assets/snow.png'
import wind_icon from '../assets/wind.png'
import humidity_icon from '../assets/humidity.png'

const Weather = () => {

const inputRef =useRef()

const [weatherData, setweatherData]=useState(false);

const allIcons ={
    "01d":clear_icon,
    "01n":clear_icon,
    "02d":cloud_icon,
    "02n":cloud_icon,
    "03d":cloud_icon,
    "03n":cloud_icon,
    "04d":drizzle_icon,
    "04n":drizzle_icon,
    "09d":rain_icon,
    "09n":rain_icon,
    "10d":rain_icon,
    "10n":rain_icon,
    "13d":snow_icon,
    "13n":snow_icon,
}

const search =async(city)=>{
    if(city ===""){
        alert("Enter City Name");
        return;
    }
    try {
        const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

        const response = await fetch (url);
        const data = await response.json();

        if(!response.ok){
            alert(data.message);
            return;
        }

        console.log(data);
        const icon = allIcons[data.weather[0].icon] || clear_icon;
        setweatherData({
            humidity: data.main.humidity,
            windSpeed: data.wind.speed,
            temperature: Math.floor(data.main.temp),
            location:data.name,
            icon: icon 
        })
    } catch (error) {
        setweatherData(false);
        console.error("Error in Fetching Weather Data")
    }
}

useEffect(()=>{
    search("Kadawatha");
},[])

  return (
        <div className=' flex flex-col items-center place-self-center p-10 rounded-2xl bg-gradient-to-br from-[#2f4680] to-[#500ae4] '>
            <div className=' flex items-center gap-3 pl-6 pr-6'>
                <input ref={inputRef} className='h-8 border-0 rounded-2xl pl-10 p-6  text-[#626262] bg-[#ebfffc] text-xl' type="text" placeholder='Search'/>
                 <button onClick={() => search(inputRef.current.value)} className="w-10 h-10 flex items-center justify-center rounded-full bg-[#ebfffc] cursor-pointer">
                    <img src={search_icon} alt="Search" className="w-6 h-6" />
                 </button>
            </div>

            {weatherData?<>

            <img className='w-40 mt-8' src={weatherData.icon} alt="" />
            <p className='text-white text-6xl'>{weatherData.temperature}°C</p>
            <p className='text-white text-3xl'>{weatherData.location}</p>
            
            <div className="flex flex-row w-full max-w-[300px] mt-10 mb-8 text-white justify-between px-4">
               <div className="flex items-start gap-2 text-xl">
               <img className="w-6 h-6" src={humidity_icon} alt="Humidity" />
                  <div>
                     <p>{weatherData.humidity}%</p>
                     <span className="block text-xs">Humidity</span>
                   </div>
                </div>
               <div className="flex items-start gap-2 text-xl">
               <img className="w-6 h-6" src={wind_icon} alt="Wind Speed" />
                  <div>
                     <p>{weatherData.windSpeed} km/h</p>
                     <span className="block text-xs">Wind Speed</span>
                   </div>
              </div>
            </div>

            </>:<></>}
     </div>
  )
}

export default Weather