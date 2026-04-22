//Car array
const cars = [
  {name: "Cabriolet", type:"Convertible", make:"Ford", img:"https://th.bing.com/th/id/OIP.VgxNGXYKuO3pveIG5er4ZQHaEK?w=271&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
  {name: "Golf", type:"Hatchbak", make:"VW", img:"https://th.bing.com/th/id/OIP.9sH8n2XoQh7l3mLZt5aXjQHaE8?w=272&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
  {name: "320i", type:"Sedan", make:"BMW", img:"https://th.bing.com/th/id/OIP.9sH8n2XoQh7l3mLZt5aXjQHaE8?w=272&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
  {name: "C-Class", type:"Sedan", make:"Benz", img:"https://th.bing.com/th/id/OIP.9sH8n2XoQh7l3mLZt5aXjQHaE8?w=272&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
  {name: "A4", type:"Sedan", make:"Audi", img:"https://th.bing.com/th/id/OIP.9sH8n2XoQh7l3mLZt5aXjQHaE8?w=272&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
  {name: "Corolla", type:"Sedan", make:"Toyota", img:"https://th.bing.com/th/id/OIP.9sH8n2XoQh7l3mLZt5aXjQHaE8?w=272&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"}
];

let correctCount = 0;
let totalCount = 0;
let currentCar = null;

//This includes all the vehciles in the dropdown menu
const makeList = document.getElementById("make-list");
["VW", "BMW", "Benz", "Audi", "Toyota"].forEach(make => {
  const option = document.createElement("option");
  option.value = make;
  option.textContent = make;
  makeList.appendChild(option);
});

//Select a random car from the array and display it
function getRandomCar() {
  return cars[Math.floor(Math.random() * cars.length)];
}

//Displays the car details
function displayCar(car) {
  document.getElementById("car-name").textContent = car.name;
  document.getElementById("car-type").textContent = car.type;
  const img = document.getElementById("car-img");
  img.src = car.img;
  img.classList.remove("hidden");
}

//Begin the game
function startGame() {
  currentCar = getRandomCar();
  displayCar(currentCar);
  document.getElementById("guess-btn").classList.remove("disabled");
}
startGame();

//Checks the user's guess
document.getElementById("guess-btn").addEventListener("click", () => {
  const selectedMake = makeList.value;
  totalCount++;
  if (selectedMake === currentCar.make) {
    correctCount++;
  }
  document.getElementById("correct").textContent = correctCount;
  document.getElementById("total").textContent = totalCount;

  //Loads a new car for the next round
  currentCar = getRandomCar();
  displayCar(currentCar);
    
});