function updateClock(){
const now = new Date();
let hours = now.getHours();
let minites = now.getMinutes();
let seconds = now.getSeconds();

hours = hours < 10 ? "0" + hours:hours;
minites = minites < 10 ? "0" + minites:minites;
seconds = seconds < 10 ? "0" + seconds:seconds;

const dateRun = `${hours}:${minites}:${seconds}`;
document.getElementById("clock").textContent = dateRun;


} 

setInterval(updateClock, 1000);

updateClock();