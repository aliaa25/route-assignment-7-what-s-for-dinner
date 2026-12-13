// =========== Recipes Data Start =============
const recipes = [
  {
    name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    image: "./images/caesar-salad.jpg",
    rating: 4.4,
    reviews: 198,
    prep: 15,
    cook: 20,
    servings: 2,
    difficulty: "Easy",
    category: "American",
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper",
    ],
    instructions: [
      "Wash and dry the romaine, then tear it into bite-size pieces.",
      "Toss the lettuce with the Caesar dressing in a large bowl until evenly coated.",
      "Add the croutons and shaved parmesan, then toss gently.",
      "Top with anchovy fillets if using. Serve with lemon wedges and black pepper.",
    ],
    nutrition: {
      calories: "280 kcal",
      protein: "9g",
      carbs: "14g",
      fat: "22g",
      fiber: "3g",
      sodium: "620mg",
    },
    tips: [
      "Chill the lettuce and the bowl before tossing for extra crispness.",
      "Dress the salad right before serving so the leaves stay crunchy.",
      "Shave the parmesan with a vegetable peeler for thin, delicate curls.",
      "Bake your own croutons with olive oil and garlic for better flavor.",
    ],
  },
  {
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    image: "./images/vegetable-curry.jpg",
    rating: 4.6,
    reviews: 289,
    prep: 20,
    cook: 30,
    servings: 4,
    difficulty: "Easy",
    category: "Asian",
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread.",
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "14g",
      carbs: "48g",
      fat: "16g",
      fiber: "12g",
      sodium: "480mg",
    },
    tips: [
      "Add vegetables in order of cooking time needed.",
      "Adjust curry powder amount to taste.",
      "Use full-fat coconut milk for creamier curry.",
      "Add protein like tofu or paneer if desired.",
    ],
  },
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "./images/Spaghetti-Carbonara.jpg",
    rating: 4.8,
    reviews: 234,
    prep: 15,
    cook: 20,
    servings: 4,
    difficulty: "Easy",
    category: "Italian",
    ingredients: [
      "400g spaghetti pasta",
      "150g pancetta, diced",
      "3 large eggs",
      "1 cup grated pecorino romano",
      "2 cloves garlic",
      "Freshly ground black pepper",
      "Salt for the pasta water",
    ],
    instructions: [
      "Boil the spaghetti in well-salted water until al dente. Save a cup of pasta water.",
      "Fry the pancetta in a pan until crispy, add the garlic for 30 seconds, then turn off the heat.",
      "Whisk the eggs with the cheese and plenty of black pepper.",
      "Toss the hot pasta with the pancetta, then quickly stir in the egg mixture.",
      "Loosen with a splash of pasta water until creamy. Serve immediately.",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbs: "62g",
      fat: "18g",
      fiber: "3g",
      sodium: "680mg",
    },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency.",
      "Take the pan off the heat before adding the eggs so they don't scramble.",
      "Never add cream. The starchy pasta water makes it silky.",
    ],
  },
  {
    name: "Chicken Tikka Masala",
    description:
      "Tender grilled chicken simmered in a rich spiced tomato cream sauce",
    image: "./images/Chiken-Tikka-Masala.jpg",
    rating: 4.7,
    reviews: 412,
    prep: 30,
    cook: 40,
    servings: 4,
    difficulty: "Medium",
    category: "Indian",
    ingredients: [
      "700g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala spice mix",
      "1 onion, finely chopped",
      "4 cloves garlic, minced",
      "1 tablespoon fresh ginger, grated",
      "400g crushed tomatoes",
      "1/2 cup heavy cream",
      "Fresh cilantro",
    ],
    instructions: [
      "Mix the chicken with yogurt and half of the spice mix. Marinate for at least 30 minutes.",
      "Grill or pan-sear the chicken until charred on the edges. Set aside.",
      "Sauté onion until golden, then add garlic, ginger and the remaining spices.",
      "Pour in the crushed tomatoes and simmer for 15 minutes.",
      "Stir in the cream and the chicken. Simmer for 10 more minutes.",
      "Garnish with cilantro and serve with rice or naan.",
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "38g",
      carbs: "18g",
      fat: "26g",
      fiber: "4g",
      sodium: "720mg",
    },
    tips: [
      "Marinate overnight for the most tender and flavorful chicken.",
      "Char the chicken well. That smoky flavor is the signature of this dish.",
      "A pinch of sugar balances the acidity of the tomatoes.",
    ],
  },
  {
    name: "Veggie Chickpea Tacos",
    description:
      "Crispy spiced chickpeas and roasted sweet potato in warm tortillas",
    image: "./images/Veggie-Chickpea.avif",
    rating: 4.5,
    reviews: 176,
    prep: 15,
    cook: 25,
    servings: 3,
    difficulty: "Easy",
    category: "Mexican",
    ingredients: [
      "1 can chickpeas, drained",
      "1 large sweet potato, cubed",
      "1 avocado, sliced",
      "6 small flour tortillas",
      "1 teaspoon smoked paprika",
      "1 teaspoon ground cumin",
      "1/2 red onion, thinly sliced",
      "1 jalapeño, sliced",
      "1 lime",
      "Fresh cilantro",
    ],
    instructions: [
      "Preheat the oven to 220°C (425°F).",
      "Toss the chickpeas and sweet potato with oil, paprika, cumin and salt.",
      "Roast for 25 minutes, turning once, until crispy and tender.",
      "Warm the tortillas in a dry pan for 20 seconds on each side.",
      "Fill the tortillas with the roasted mix, avocado, red onion and jalapeño.",
      "Finish with a squeeze of lime and fresh cilantro.",
    ],
    nutrition: {
      calories: "410 kcal",
      protein: "13g",
      carbs: "58g",
      fat: "15g",
      fiber: "14g",
      sodium: "540mg",
    },
    tips: [
      "Pat the chickpeas dry before roasting so they get crispy.",
      "Pickle the red onion in lime juice for 10 minutes for extra tang.",
      "Spread the vegetables in a single layer so they roast instead of steam.",
    ],
  },
  {
    name: "Margherita Pizza",
    description:
      "Thin crust pizza topped with fresh tomato, mozzarella and basil",
    image: "./images/margherita-pizza.jpg",
    rating: 4.6,
    reviews: 358,
    prep: 45,
    cook: 15,
    servings: 2,
    difficulty: "Medium",
    category: "Italian",
    ingredients: [
      "300g pizza dough",
      "1/2 cup crushed San Marzano tomatoes",
      "200g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "1 clove garlic",
      "Salt",
    ],
    instructions: [
      "Preheat the oven to its highest setting with a baking tray inside for 30 minutes.",
      "Stretch the dough on a floured surface into a thin round.",
      "Spread the tomatoes over the dough, leaving a border for the crust.",
      "Tear the mozzarella over the top and drizzle with olive oil.",
      "Slide onto the hot tray and bake for 8 to 12 minutes until the crust is blistered.",
      "Top with fresh basil leaves and serve right away.",
    ],
    nutrition: {
      calories: "620 kcal",
      protein: "26g",
      carbs: "78g",
      fat: "22g",
      fiber: "5g",
      sodium: "910mg",
    },
    tips: [
      "A very hot oven is the secret to a crisp, airy crust.",
      "Drain the mozzarella on paper towels so the pizza doesn't turn soggy.",
      "Add the basil after baking to keep its fresh flavor.",
    ],
  },
  {
    name: "Salmon Sushi Rolls",
    description: "Homemade maki rolls with fresh salmon, cucumber and avocado",
    image: "./images/Salmon_maki.png",
    rating: 4.3,
    reviews: 142,
    prep: 60,
    cook: 20,
    servings: 4,
    difficulty: "Hard",
    category: "Japanese",
    ingredients: [
      "2 cups sushi rice",
      "3 tablespoons rice vinegar",
      "1 tablespoon sugar",
      "300g sushi-grade salmon",
      "1 cucumber, cut into strips",
      "1 avocado, sliced",
      "5 nori sheets",
      "Soy sauce",
      "Pickled ginger and wasabi",
    ],
    instructions: [
      "Rinse the rice until the water runs clear, then cook it according to the package.",
      "Mix the vinegar and sugar, then fold it gently into the warm rice. Let it cool.",
      "Place a nori sheet on a bamboo mat and spread a thin layer of rice over it.",
      "Lay the salmon, cucumber and avocado in a line near the edge.",
      "Roll tightly using the mat, pressing gently to seal.",
      "Slice with a wet sharp knife and serve with soy sauce, ginger and wasabi.",
    ],
    nutrition: {
      calories: "360 kcal",
      protein: "22g",
      carbs: "52g",
      fat: "9g",
      fiber: "4g",
      sodium: "820mg",
    },
    tips: [
      "Wet your hands to keep the rice from sticking.",
      "Use only a thin layer of rice. Too much makes the roll fall apart.",
      "Wipe the knife with a damp cloth between each cut.",
      "Buy fish labeled sushi-grade and keep it cold until you use it.",
    ],
  },
  {
    name: "Greek Salad",
    description:
      "Crisp cucumber, tomato and feta tossed in oregano olive oil dressing",
    image: "./images/Greek-Salad.webp",
    rating: 4.2,
    reviews: 121,
    prep: 10,
    cook: 0,
    servings: 2,
    difficulty: "Easy",
    category: "Greek",
    ingredients: [
      "3 ripe tomatoes, cut into wedges",
      "1 cucumber, sliced thickly",
      "1/2 red onion, thinly sliced",
      "1/2 cup Kalamata olives",
      "150g feta cheese",
      "3 tablespoons extra virgin olive oil",
      "1 tablespoon red wine vinegar",
      "1 teaspoon dried oregano",
    ],
    instructions: [
      "Combine the tomatoes, cucumber, onion and olives in a large bowl.",
      "Whisk the olive oil, vinegar, oregano and a pinch of salt.",
      "Pour the dressing over the vegetables and toss gently.",
      "Place a slab of feta on top and sprinkle with extra oregano.",
    ],
    nutrition: {
      calories: "260 kcal",
      protein: "8g",
      carbs: "12g",
      fat: "21g",
      fiber: "3g",
      sodium: "710mg",
    },
    tips: [
      "Use ripe, in-season tomatoes. They make the whole salad.",
      "Keep the feta in a block instead of crumbling it for a more authentic look.",
      "Salt lightly. The feta and olives are already salty.",
    ],
  },
  {
    name: "Fluffy Buttermilk Pancakes",
    description:
      "Soft, golden pancakes served with maple syrup and fresh berries",
    image: "./images/Pancakes.jpg",
    rating: 4.9,
    reviews: 503,
    prep: 10,
    cook: 15,
    servings: 4,
    difficulty: "Easy",
    category: "American",
    ingredients: [
      "2 cups all-purpose flour",
      "2 tablespoons sugar",
      "2 teaspoons baking powder",
      "1/2 teaspoon baking soda",
      "1/2 teaspoon salt",
      "2 cups buttermilk",
      "2 large eggs",
      "3 tablespoons melted butter",
      "Maple syrup and fresh berries",
    ],
    instructions: [
      "Whisk the flour, sugar, baking powder, baking soda and salt in a large bowl.",
      "In another bowl, whisk the buttermilk, eggs and melted butter.",
      "Pour the wet mixture into the dry and stir until just combined. A few lumps are fine.",
      "Heat a lightly buttered pan over medium heat and pour 1/4 cup of batter per pancake.",
      "Cook until bubbles form on top, flip, and cook another 1 to 2 minutes.",
      "Serve warm with maple syrup and berries.",
    ],
    nutrition: {
      calories: "340 kcal",
      protein: "10g",
      carbs: "50g",
      fat: "11g",
      fiber: "2g",
      sodium: "590mg",
    },
    tips: [
      "Don't overmix the batter. Lumps make pancakes fluffy.",
      "Let the batter rest for 5 minutes before cooking.",
      "Keep finished pancakes warm in a 90°C oven while you cook the rest.",
    ],
  },
  {
    name: "Beef Bourguignon",
    description:
      "Slow-braised beef in red wine with mushrooms, carrots and pearl onions",
    image: "./images/Beef-Bourgignon.jpg",
    rating: 4.8,
    reviews: 267,
    prep: 30,
    cook: 150,
    servings: 6,
    difficulty: "Hard",
    category: "French",
    ingredients: [
      "1.2kg beef chuck, cut into cubes",
      "200g bacon lardons",
      "750ml dry red wine",
      "2 cups beef stock",
      "3 carrots, sliced",
      "250g mushrooms, quartered",
      "12 pearl onions",
      "3 cloves garlic",
      "2 tablespoons tomato paste",
      "Fresh thyme and bay leaves",
    ],
    instructions: [
      "Pat the beef dry and sear it in batches in a hot Dutch oven. Set aside.",
      "Cook the bacon in the same pot, then add the carrots, garlic and tomato paste.",
      "Return the beef to the pot and pour in the wine and stock. Add the thyme and bay leaves.",
      "Cover and cook in a 160°C (320°F) oven for 2 hours until the beef is very tender.",
      "Sauté the mushrooms and pearl onions in butter until golden.",
      "Stir them into the stew and cook uncovered for 20 more minutes to thicken the sauce.",
      "Serve with mashed potatoes or crusty bread.",
    ],
    nutrition: {
      calories: "590 kcal",
      protein: "42g",
      carbs: "20g",
      fat: "34g",
      fiber: "4g",
      sodium: "780mg",
    },
    tips: [
      "Brown the beef in small batches. Crowding the pan makes it steam.",
      "Use a wine you would happily drink. The flavor concentrates as it cooks.",
      "It tastes even better the next day, so make it a day ahead.",
      "Dry the beef well before searing for a deep brown crust.",
    ],
  },
];

// =========== Recipes Data End =============

// ===========  Show Random Recipe Start =============


var lastIndex = -1;

function showRecipe(){
    var currentIndex;

    do{
      currentIndex = Math.floor(Math.random() * recipes.length);
    }while(currentIndex === lastIndex);
    
    lastIndex = currentIndex;
    var randomRecipe = recipes[currentIndex];

    document.getElementById("recipe-name").textContent = randomRecipe.name;
    document.getElementById("recipe-description").textContent = randomRecipe.description;
    document.getElementById("recipe-image").src = randomRecipe.image;
    document.getElementById("rating-average").textContent = randomRecipe.rating;
    document.getElementById("rating-quantity").textContent = `(${randomRecipe.reviews} reviews)`;
    document.getElementById("prep-time-display").textContent = `${randomRecipe.prep} min`;
    document.getElementById("cook-time-display").textContent = `${randomRecipe.cook} min`;
    document.getElementById("servings-display").textContent = `${randomRecipe.servings} people`;
    document.getElementById("difficulty-badge").textContent = randomRecipe.difficulty;
    document.getElementById("category-badge").textContent = randomRecipe.category;
    document.getElementById("calories-value").textContent = randomRecipe.nutrition.calories;
    document.getElementById("protein-value").textContent = randomRecipe.nutrition.protein;
    document.getElementById("carbs-value").textContent = randomRecipe.nutrition.carbs;
    document.getElementById("fat-value").textContent = randomRecipe.nutrition.fat;
    document.getElementById("fiber-value").textContent = randomRecipe.nutrition.fiber;
    document.getElementById("sodium-value").textContent = randomRecipe.nutrition.sodium;

    document.getElementById("ingredients-list").innerHTML = randomRecipe.ingredients.map((item) => `<li>${item}</li>`).join("");

    document.getElementById("instructions-list").innerHTML = randomRecipe.instructions.map((step) => `<li>${step}</li>`).join("");

    document.getElementById("tips-list").innerHTML = randomRecipe.tips.map((tip) => `
    <div class="tip-item">
      <i class="fa-solid fa-circle-check"></i>
      <p>${tip}</p>
    </div>`).join("");

    var isLong = randomRecipe.prep + randomRecipe.cook > 45;
    var warning = document.getElementById("time-warning");
    warning.classList.toggle("d-none", !isLong);
    warning.classList.toggle("d-flex", isLong);
}

// ===========  Show Random Recipe End =============

// =========== Recipe Button Start =============

document.getElementById("try-another-btn").addEventListener("click", function () {
    showRecipe();
    document.querySelector("main").scrollIntoView({ behavior: "smooth", block: "start" });
});

// =========== Recipe Button End =============


showRecipe();