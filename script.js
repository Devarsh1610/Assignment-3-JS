async function getWeather() {
    const city = document.getElementById('CityInput').value; // 'value' must be lowercase
    const apikey = '706290f033f76137621cd41934fa387e'; // Use semicolon instead of comma
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === 200) {
            const output = `
                <p><strong>City:</strong> ${data.name}</p>
                <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
                <p><strong>Condition:</strong> ${data.weather[0].description}</p>
                <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="weather icon">
            `;
            document.getElementById('weatherResult').innerHTML = output;
        } else {
            document.getElementById('weatherResult').innerHTML = `<p>City not found!</p>`;
        }
    } catch (error) {
        document.getElementById('weatherResult').innerHTML = 'Error fetching weather data.';
        console.error("Fetch error:", error);
    }
}
