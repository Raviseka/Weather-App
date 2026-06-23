async function getWeather() {

    const city = document.getElementById("cityInput").value;

    const apiKey = "YOUR_API_KEY";

    const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        document.getElementById("city").innerHTML = data.name;
        document.getElementById("temperature").innerHTML =
            data.main.temp + "°C";

        document.getElementById("description").innerHTML =
            data.weather[0].description;

        document.getElementById("humidity").innerHTML =
            data.main.humidity + "%";

        document.getElementById("wind").innerHTML =
            data.wind.speed + " km/h";

    }
    catch(error){
        alert("City not found!");
    }
}