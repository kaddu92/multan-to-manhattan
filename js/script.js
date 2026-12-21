// Multan to Manhattan - script.js
// Aisha Azeem


// ----- Clocks on the home page -----
var multanClock = document.getElementById("time-multan");
var nycClock = document.getElementById("time-nyc");

function updateClocks() {
  var now = new Date();
  multanClock.textContent = now.toLocaleTimeString("en-US", { timeZone: "Asia/Karachi", hour: "numeric", minute: "2-digit" });
  nycClock.textContent = now.toLocaleTimeString("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" });
}

// only run if the clocks are on this page
if (multanClock) {
  updateClocks();
  setInterval(updateClocks, 1000);
}

// ----- "What should I eat?" button on the home page -----
var foodButton = document.getElementById("food-button");
var foodResult = document.getElementById("food-result");

var dishes = [
  "My mom's biryani",
  "Sohan halwa",
  "A Chaunsa mango",
  "Chicken karahi with naan",
  "Haleem",
  "A cold glass of lassi"
];

function pickDish() {
  var random = Math.floor(Math.random() * dishes.length);
  foodResult.textContent = "Try: " + dishes[random];
}

if (foodButton) {
  foodButton.addEventListener("click", pickDish);
}

// ----- Tip buttons on The Move page -----
var tipButtons = document.querySelectorAll(".tip-button");

function toggleTip() {
  // the tip text is right after the button
  var tipText = this.nextElementSibling;

  if (tipText.hidden) {
    tipText.hidden = false;
    this.textContent = "Hide my tip";
    this.setAttribute("aria-expanded", "true");
  } else {
    tipText.hidden = true;
    this.textContent = "Show my tip";
    this.setAttribute("aria-expanded", "false");
  }
}

for (var i = 0; i < tipButtons.length; i++) {
  tipButtons[i].addEventListener("click", toggleTip);
}

// ----- Multan vs New York on the Life in NYC page -----
var multanButton = document.getElementById("multan-button");
var nycButton = document.getElementById("nyc-button");
var compareBox = document.getElementById("compare");
var compareImage = document.getElementById("compare-image");
var weather = document.getElementById("weather-text");
var food = document.getElementById("food-text");
var transport = document.getElementById("transport-text");

function showMultan() {
  weather.textContent = "Very hot summers and mild winters. Snow is something you only see in pictures.";
  food.textContent = "My mom's biryani, sohan halwa and mangoes everywhere in summer.";
  transport.textContent = "Cars, motorbikes and rickshaws. Not much walking in the heat.";
  compareImage.src = "images/multan-hero.jpg";
  compareImage.srcset = "images/multan-hero.jpg 1x, images/multan-hero-2x.jpg 2x";
  compareImage.alt = "Aerial view of Multan";
  compareBox.classList.remove("nyc");
  multanButton.classList.add("active");
  nycButton.classList.remove("active");
}

function showNYC() {
  weather.textContent = "Real seasons, including cold winters and actual snow.";
  food.textContent = "Food from every country on one street, plus late night halal carts.";
  transport.textContent = "The subway and a lot of walking. Comfortable shoes are a must.";
  compareImage.src = "images/nyc-hero.jpg";
  compareImage.srcset = "images/nyc-hero.jpg 1x, images/nyc-hero-2x.jpg 2x";
  compareImage.alt = "The Manhattan skyline at night";
  compareBox.classList.add("nyc");
  nycButton.classList.add("active");
  multanButton.classList.remove("active");
}

if (multanButton) {
  multanButton.addEventListener("click", showMultan);
  nycButton.addEventListener("click", showNYC);
}
