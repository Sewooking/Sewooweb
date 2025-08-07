const API_KEY = "b038b4ba53e5c3a9a1a03242eeb7d2a9" ;



function onGeoOk (position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    fetch(url)
    .then(response => response.json())
    .then((data) => {
        const weather = document.querySelector("#weather span:last-child");
        const ctiy = document.querySelector("#weather span:first-child");
        ctiy.innerText = `${data.name} /`;
        weather.innerText = `${data.weather[0].main} / ${data.main.temp}`;
    });
    console.log (url);
    console.log ("You Live in", lat, lon);
}

function onGeoErorr() {
    alert("위치를 알 수 없습니다.")
}

navigator.geolocation.getCurrentPosition(onGeoOk, onGeoErorr);