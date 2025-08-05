const button = document.getElementById("clickButton");
const counter = document.getElementById("counter");

let clicks = localStorage.getItem("clicks") || 0;
counter.innerText = clicks;

button.addEventListener("click", () => {
  clicks++;
  localStorage.setItem("clicks", clicks);
  counter.innerText = clicks;
});
