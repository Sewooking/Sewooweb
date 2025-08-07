const pngs = ["A1.png","A2.jpg","A3.png", "A4.jpg","A5.jpg"];

const chosenImage = pngs[Math.floor(Math.random()* pngs.length)];

const bgpngs = document.createElement("img");

bgpngs.src = `img/${chosenImage}`;

document.body.appendChild(bgpngs);