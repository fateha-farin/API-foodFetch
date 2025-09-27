const input = document.getElementById("country");
const button = document.getElementById("search");
const container = document.getElementById("cardsContainer");

async function fetchMeals(country) {
  try {
    const url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`;
    const res = await fetch(url);
    const data = await res.json();

    container.innerHTML = "";

    if (!data.meals) {
      container.innerHTML = `<p style="color:red; text-align:center; font-weight:bold;">No meals found for "${country}"</p>`;
      return;
    }

    data.meals.forEach((meal) => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <h2>${meal.strMeal}</h2>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    console.error("Error:", error);
    container.innerHTML = `<p style="color:red;">Something went wrong. Try again.</p>`;
  }
}

button.addEventListener("click", () => {
  const country = input.value.trim();
  if (country) {
    fetchMeals(country);
  }
});

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    button.click();
  }
});
