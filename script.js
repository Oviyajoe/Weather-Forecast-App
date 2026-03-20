document.addEventListener('DOMContentLoaded', () =>{
  const cityInput = document.getElementById('city-input')
  const getWeather =document.getElementById('get-weather-btn')
  const weatherInfo = document.getElementById('weather-info')
  const cityName = document.getElementById('city-name')
  const temperature = document.getElementById('temperature')
  const description = document.getElementById('description')
  const errorMessage = document.getElementById('error-message')

  const API_KEY = "f5583eabd60b126cccd45996d27dcda9" //env var

  getWeather.addEventListener('click', async() => {
    const city = cityInput.value.trim()
    if(!city) return

    try {
      const display  = await fetchWeatherData(city)
      displayWeatherData(display)

    } catch (error) {
    ShowError()
    }
    
  })
  async function fetchWeatherData(city){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    
    const response =  await fetch(url)
    console.log(typeof response);
    console.log("RESPONSE", response);
    
    if(!response.ok)
     throw new Error("Not found!");
     
    const display = await response.json()
    return display
      


  }
  function displayWeatherData(display){
    console.log(display);
    const {name, main, weather} = display;
    cityName.textContent = name;
    temperature.textContent = `Temperature: ${main.temp}`
    description.textContent = `Weather: ${weather[0].description}`

    weatherInfo.classList.remove('hidden')
    errorMessage.classList.add('hidden')
  }
  function ShowError(){
    weatherInfo.classList.add('hidden')
    errorMessage.classList.remove('hidden')
  }
})