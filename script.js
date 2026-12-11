var allMeals = [];
var shownCount = 0;

function connect() {
    var searchTerm = document.getElementById("searchBox").value.trim();
    var howMany = parseInt(document.getElementById("howMany").value);

    var message = document.getElementById("message");
    var area = document.getElementById("displayArea");

    // purono result muche dao ar upor theke shuru koro
    area.textContent = "";
    message.textContent = "";
    allMeals = [];
    shownCount = 0;
    window.scrollTo(0, 0);

    if (searchTerm == "") {
        message.textContent = "Please type a meal name.";
        return;
    }
    if (isNaN(howMany) || howMany < 1) {
        message.textContent = "Please enter how many results you want (1 or more).";
        return;
    }

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

    fetch(url)
    .then(res => res.json())
    .then(data => {
        if (data.meals == null) {
            message.textContent = "No meal found for \"" + searchTerm + "\".";
            return;
        }
        allMeals = data.meals;
        shownCount = Math.min(howMany, allMeals.length);

        message.textContent = "Found " + allMeals.length + " meal(s). Showing " + shownCount + ".";
        display(allMeals.slice(0, shownCount));
    })
    .catch(() => {
        message.textContent = "Something went wrong. Check your internet and try again.";
    });
}

function showAll() {
    var message = document.getElementById("message");

    if (allMeals.length == 0) {
        message.textContent = "Please search for a meal first.";
        return;
    }
    if (shownCount >= allMeals.length) {
        message.textContent = "All " + allMeals.length + " meal(s) are already shown.";
        return;
    }

    display(allMeals.slice(shownCount));
    shownCount = allMeals.length;
    message.textContent = "Showing all " + allMeals.length + " meal(s).";
}

function display(meals) {
    var area = document.getElementById("displayArea");

    for (var i = 0; i < meals.length; i++) {
        var meal = meals[i];
        var col = document.createElement("div");
        col.classList.add("col-md-6", "col-lg-4");
        col.innerHTML = `
            <div class="card h-100 shadow-sm">
                <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
                <div class="card-body">
                    <p class="text-muted mb-1">Meal ID: ${meal.idMeal}</p>
                    <h5 class="card-title">Meal Title: ${meal.strMeal}</h5>
                    <p class="mb-1"><b>Meal Name:</b> ${meal.strMeal}</p>
                    <p class="mb-2">Category: ${meal.strCategory} | Area: ${meal.strArea}</p>
                    <h6>Cooking Instruction:</h6>
                    <div class="instruction">${meal.strInstructions}</div>
                </div>
            </div>`;
        area.appendChild(col);
    }
}