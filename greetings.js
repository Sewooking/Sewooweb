const onDisplay = document.querySelector("div.onDispaly:first-child h1");

console.dir (onDisplay);

function handleDisplayClick() {
    onDisplay.style.color = "green";
}

function handleMouseEnter () {
    onDisplay.innerText = "Boy";
}

function handleMouseLeave () {
    onDisplay.innerText = "Good";
}

function handleCopy () {
    alert ("Copy!");
}

function wifionline () {
    alert ("Wifi가 연결 되었습니다.");
}

function wifioffline () {
    alert ("Wifi의 연결이 종료되었습니다.");
}

onDisplay.addEventListener("click", handleDisplayClick);
onDisplay.onmouseenter = handleMouseEnter
onDisplay.addEventListener("mouseleave", handleMouseLeave);


window.addEventListener("copy",handleCopy);
window.addEventListener("offline", wifioffline);
window.addEventListener("online", wifionline);

// _________________________________________________________________________

const loginform = document.querySelector("#login-form")
const logininput = document.querySelector("#login-form input");
const greeting = document.querySelector("#greeting");

const HIDDEN_CLASSNAME = "hidden";
const USERNAME_KEY = "username";

function loginsubmit(event) {
    event.preventDefault();
    const username = logininput.value;  
    localStorage.setItem(USERNAME_KEY, username);
    loginform.classList.add(HIDDEN_CLASSNAME);
    console.log(username);
    printGreeting (username);
}

function printGreeting (username) {
    greeting.innerText = `Hello ${username}`;
    greeting.classList.remove(HIDDEN_CLASSNAME);
}


loginform.addEventListener("submit",loginsubmit)


const saveUserName = localStorage.getItem(USERNAME_KEY);

if (saveUserName === null) {
    loginform.classList.remove(HIDDEN_CLASSNAME);
    loginform.addEventListener("submit",loginsubmit);
} else {
    printGreeting (saveUserName);
}
