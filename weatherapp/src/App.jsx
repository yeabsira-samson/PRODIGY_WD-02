import { useState } from 'react'
import './App.css'

function App() {
 const [city, setCity] = useState("");
const [error, setError] = useState("");
 const [weather , setWeather] = useState(null);
 const apiKey ="64e9f26652fbab8d7085aaeb6005e455";
 const getWeather = async(e)=>{
  e.preventDefault();
  if(!city) return;
  try{
    setError(" ");
    const res =await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
    if(!res.ok){
      throw new Error("City not found");
    }
    const data = await res.json();
    setWeather(data);
  }catch(err){
    setWeather(null);
    setError(err.message);
  }
 }
  return (
    
      <div>
        <video autoPlay muted loop playsInline className='bg-video'>
        <source src="/CloudySky.mp4" type="video/mp4" />
         </video>
        <div className="vid-overlay"></div>
             <div className="app">
                 <h1>Weather App</h1>
                 <form onSubmit={getWeather}>
                  <input type="text" placeholder='Enter a city e.g. London'  className='input_val' 
                     value={city} onChange={(e) => setCity(e.target.value)} />
                 </form>
                {error && (
                  <p className='error'>{error}</p>
                )}
                {weather && (
                  <div className="weather-info">
                    <h2>{weather.name}</h2>
                    <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
                    alt="Weather icon" />
                    <p>{weather.main.temp}°C</p>
                    <p>{weather.weather[0].description}</p>
                  </div>
                )}
             </div>
    </div>
  )
}

export default App
