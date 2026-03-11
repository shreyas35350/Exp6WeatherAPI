const apiKey = "cb506559030a43bb8bb52453261103";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

function getWeather(){

let city = cityInput.value;

if(city === ""){
alert("Please enter city name");
return;
}

let url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

fetch(url)

.then(response => response.json())

.then(data => {

document.getElementById("city").innerText = data.location.name + ", " + data.location.country;

document.getElementById("temp").innerText = "Temperature : " + data.current.temp_c + " °C";

document.getElementById("desc").innerText = "Condition : " + data.current.condition.text;

document.getElementById("humidity").innerText = "Humidity : " + data.current.humidity + "%";

document.getElementById("wind").innerText = "Wind : " + data.current.wind_kph + " km/h";

document.getElementById("icon").src = "https:" + data.current.condition.icon;

})

.catch(error => {

alert("City not found");

});

}