const addBtn = document.getElementById("add");
const cityInput = document.getElementById("cityInput");
const cityOutput = document.getElementById("cityoutput");
const description = document.getElementById("description");
const temp = document.getElementById("temp");
const wind = document.getElementById("wind");

async function displayDetails() {
  const weatherResuit = await (
    await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityInput.value}&appid=f74c6caa9461f2bf668ce3fc702b189e`,
    )
  ).json();
  console.log(weatherResuit);
  convertData(weatherResuit);
}

addBtn.addEventListener("click", displayDetails);

function convertData(data) {
  cityOutput.innerHTML = data["name"];
  description.innerHTML = data["weather"][0]["description"];
  temp.innerHTML = convertToCel(data["main"]["temp"]);
  wind.innerHTML = data["wind"]["speed"];
}

function convertToCel(temp) {
  return Math.round(temp - 273);
}
