const cities = [
  "Delhi", "Mumbai", "Chennai", "Kolkata", "Bengaluru",
  "Hyderabad", "Ahmedabad", "Pune", "Jaipur", "Lucknow"
];

const apiKey = "69ff1589030ee6f641152422223076c6"; 
const container = document.getElementById("weatherContainer");

cities.forEach(city => {
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=Delhi,Mumbai,Chennai,Kolkata,Bengaluru,Hyderabad,Ahmedabad,Pune,Jaipur,Lucknow,IN&appid="69ff1589030ee6f641152422223076c6"
&units=metric`)
    .then(res => res.json())
    .then(data => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>${data.name}</h3>
        <p><strong>${data.weather[0].main}</strong></p>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Humidity: ${data.main.humidity}%</p>
      `;
      container.appendChild(card);
    })
    .catch(error => {
      console.error("Error fetching weather data:", error);
    });
});
