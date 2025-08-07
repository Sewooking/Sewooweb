const clock = document.querySelector("h2#clock");

function onClock () {
    const date = new Date;
    const hours = String(date.getHours()).padStart(2, "0");
    const minute = String(date.getMinutes()).padStart(2, "0");
    const second = String(date.getSeconds()).padStart(2, "0");
    clock.innerText = `${hours}:${minute}:${second}`;
}

onClock();
setInterval(onClock, 1000);
