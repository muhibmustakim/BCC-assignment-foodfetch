let country = "";
let container = document.getElementById("cardsContainer");
let input = document.getElementById("countryInput");
let button = document.getElementById("searchBtn");

async function food() {
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`
  );
  let obj = await response.json();
  let foods = obj.meals;

  // clear old results
  container.innerHTML = "";

  if (!foods) {
    container.innerHTML = "<p class='text-red-500'>No meals found!</p>";
    return;
  }

  for (let food of foods) {
    let div = document.createElement("div");
    let h2 = document.createElement("h2");
    let img = document.createElement("img");

    div.className = "card bg-blue-300 shadow-sm";
    img.className = "image";
    h2.className = "title";

    if (food.strMealThumb) {
      img.src = food.strMealThumb;
    }
    if (food.strMeal) {
      h2.textContent = food.strMeal;
    }

    div.appendChild(img);
    div.appendChild(h2);
    container.appendChild(div);
  }
}

button.addEventListener("click", () => {
  country = input.value.trim();
  if (country) {
    food();
  }
});

document.addEventListener("keypress", (e) => {
  country = input.value.trim();
  if (e.key === "Enter" && country) {
    food();
  }
});
