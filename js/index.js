 var icons = {
  calories: "fa-solid fa-fire",
  protein: "fa-solid fa-dumbbell",
  carbs: "fa-solid fa-wheat-awn",
  fat:'fa-solid fa-droplet',
  fiber:'fa-solid fa-seedling',
  sodium:'fa-solid fa-box-archive'
};

 var meals = [{
        name: "Creamy Spaghetti Carbonara",
        description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
        imgCover: "./images/p1.jpeg",
        prepTime: "50 min",
        cookTime: "20 min",
        totalTime: 35,
        servings: "4 people",
        difficulty: "Easy",
        category: "Italian",
        ratingsAverage: 4.8,
        ratingsQuantity: 234,
        ingredients: ["400g spaghetti pasta", "200g pancetta or guanciale, diced", "4 large eggs", "100g Pecorino Romano cheese, grated", "50g Parmesan cheese, grated", "Freshly ground black pepper", "Salt for pasta water"],
        instructions: ["Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.", "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.", "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.", "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.", "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.", "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"],
        nutrition: {
            calories: "520 kcal",
            protein: "28g",
            carbs: "62g",
            fat: "18g",
            fiber: "3g",
            sodium: "680mg"
        },
        tips: ["Use room temperature eggs for a smoother sauce consistency", "Work quickly when mixing eggs with hot pasta to avoid scrambling", "Reserve extra pasta water - it's the secret to perfect creaminess", "Freshly grated cheese makes all the difference in flavor", "Never add cream - authentic carbonara is made with eggs only"]
    },    {
        name: "Chicken Tikka Masala",
        description: "Rich and creamy Indian curry with tender chicken pieces",
        image: "chicken tikka masala curry with rice, indian food, professional photography",
        imgCover: "./images/tikka.jpeg",
        prepTime: "20 min",
        cookTime: "30 min",
        totalTime: 50,
        servings: "4 people",
        difficulty: "Intermediate",
        category: "Asian",
        ratingsAverage: 4.7,
        ratingsQuantity: 389,
        ingredients: ["600g chicken breast, cubed", "1 cup plain yogurt", "2 tablespoons tikka masala paste", "400ml coconut cream", "1 onion, diced", "4 cloves garlic, minced", "2 tablespoons ginger, grated", "400g canned tomatoes", "Fresh cilantro for garnish"],
        instructions: ["Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.", "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.", "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.", "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.", "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.", "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice."],
        nutrition: {
            calories: "450 kcal",
            protein: "38g",
            carbs: "24g",
            fat: "22g",
            fiber: "4g",
            sodium: "760mg"
        },
        tips: ["Marinate chicken overnight for deeper flavor", "Use full-fat coconut cream for richest sauce", "Adjust spice level by varying the tikka paste amount", "Serve with naan bread and basmati rice"]
    }, {
        name: "Beef Tacos",
        description: "Flavorful Mexican tacos with seasoned ground beef",
        image: "beef tacos with toppings, mexican street food, food photography",
        imgCover: "./images/takko.jpeg",
        prepTime: "15 min",
        cookTime: "20 min",
        totalTime: 35,
        servings: "4 people",
        difficulty: "Easy",
        category: "American",
        ratingsAverage: 4.6,
        ratingsQuantity: 278,
        ingredients: ["500g ground beef", "8 taco shells", "1 onion, diced", "2 tablespoons taco seasoning", "Shredded lettuce", "Diced tomatoes", "Shredded cheddar cheese", "Sour cream", "Salsa"],
        instructions: ["Heat a large skillet over medium-high heat. Cook ground beef until browned.", "Add diced onion and cook until softened, about 5 minutes.", "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.", "Warm taco shells according to package directions.", "Fill each shell with seasoned beef.", "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately."],
        nutrition: {
            calories: "420 kcal",
            protein: "26g",
            carbs: "32g",
            fat: "20g",
            fiber: "4g",
            sodium: "780mg"
        },
        tips: ["Drain excess fat from beef for healthier tacos", "Warm shells in oven for better texture", "Prepare all toppings before cooking beef", "Use ground turkey for a lighter option"]
    }, {
        name: "Caesar Salad",
        description: "Classic salad with crispy romaine and creamy dressing",
        image: "caesar salad with parmesan and croutons, fresh salad, food photography",
        imgCover: "./images/salad.jpeg",
        prepTime: "46 min",
        cookTime: "0 min",
        totalTime: 15,
        servings: "2 people",
        difficulty: "Easy",
        category: "Mediterranean",
        ratingsAverage: 4.4,
        ratingsQuantity: 198,
        ingredients: ["1 large romaine lettuce", "1/2 cup Caesar dressing", "1/2 cup parmesan cheese, shaved", "1 cup croutons", "2 anchovy fillets (optional)", "Lemon wedges", "Black pepper"],
        instructions: ["Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.", "Place lettuce in a large salad bowl.", "Add Caesar dressing and toss until evenly coated.", "Add croutons and half the parmesan cheese. Toss gently.", "Top with remaining parmesan shavings and anchovies if using.", "Serve immediately with lemon wedges and fresh black pepper."],
        nutrition: {
            calories: "320 kcal",
            protein: "12g",
            carbs: "18g",
            fat: "22g",
            fiber: "3g",
            sodium: "680mg"
        },
        tips: ["Use cold, crisp lettuce for best texture", "Make homemade croutons for better flavor", "Add grilled chicken for a complete meal", "Don't dress salad until ready to serve"]
    },  {
        name: "Vegetable Curry",
        description: "Hearty vegetarian curry with coconut milk",
        image: "vegetable curry with rice, vegan food, food photography",
        imgCover: "./images/veg.jpeg",
        prepTime: "20 min",
        cookTime: "30 min",
        totalTime: 50,
        servings: "4 people",
        difficulty: "Easy",
        category: "Asian",
        ratingsAverage: 4.6,
        ratingsQuantity: 289,
        ingredients: ["2 potatoes, cubed", "1 cauliflower, florets", "2 carrots, sliced", "1 can chickpeas", "400ml coconut milk", "3 tablespoons curry powder", "1 onion, diced", "3 cloves garlic, minced", "Fresh spinach"],
        instructions: ["Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.", "Add potatoes and carrots, cook for 5 minutes.", "Pour in coconut milk and 1 cup water. Bring to simmer.", "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.", "Stir in fresh spinach and cook until wilted.", "Serve hot over basmati rice or with naan bread."],
        nutrition: {
            calories: "380 kcal",
            protein: "14g",
            carbs: "48g",
            fat: "16g",
            fiber: "12g",
            sodium: "480mg"
        },
        tips: ["Add vegetables in order of cooking time needed", "Adjust curry powder amount to taste", "Use full-fat coconut milk for creamier curry", "Add protein like tofu or paneer if desired"]
    }, {
        name: "BBQ Pulled Pork",
        description: "Slow-cooked tender pork in smoky barbecue sauce",
        image: "bbq pulled pork sandwich, american food, food photography",
        imgCover: "./images/BBQ.jpeg",
        prepTime: "15 min",
        cookTime: "240 min",
        totalTime: 255,
        servings: "4 people",
        difficulty: "Easy",
        category: "American",
        ratingsAverage: 4.7,
        ratingsQuantity: 412,
        ingredients: ["1kg pork shoulder", "1 cup BBQ sauce", "1/2 cup apple cider vinegar", "2 tablespoons brown sugar", "1 tablespoon paprika", "1 tablespoon garlic powder", "Burger buns", "Coleslaw for serving"],
        instructions: ["Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.", "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.", "Cook on low for 8 hours or high for 4 hours until meat is very tender.", "Remove pork and shred with two forks. Discard excess fat.", "Return shredded pork to slow cooker, mix with BBQ sauce.", "Serve on toasted buns with coleslaw on top."],
        nutrition: {
            calories: "620 kcal",
            protein: "48g",
            carbs: "52g",
            fat: "22g",
            fiber: "3g",
            sodium: "1180mg"
        },
        tips: ["Use pork shoulder for best results - it stays moist", "Let pork rest before shredding for juicier meat", "Make your own BBQ sauce for better flavor", "Leftovers freeze well for up to 3 months"]
    },   {
        name: "Shrimp Scampi",
        description: "Garlicky shrimp in white wine butter sauce",
        image: "shrimp scampi with pasta, seafood, food photography",
        imgCover: "./images/shrimp.jpeg",
        prepTime: "60 min",
        cookTime: "15 min",
        totalTime: 25,
        servings: "2 people",
        difficulty: "Easy",
        category: "Seafood",
        ratingsAverage: 4.8,
        ratingsQuantity: 356,
        ingredients: ["400g large shrimp, peeled", "300g linguine pasta", "6 cloves garlic, minced", "1/2 cup white wine", "4 tablespoons butter", "2 tablespoons olive oil", "Fresh parsley, chopped", "Lemon juice and zest", "Red pepper flakes"],
        instructions: ["Cook linguine according to package directions. Reserve 1 cup pasta water.", "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.", "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.", "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.", "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.", "Garnish with parsley, lemon zest, and serve immediately."],
        nutrition: {
            calories: "520 kcal",
            protein: "36g",
            carbs: "54g",
            fat: "18g",
            fiber: "3g",
            sodium: "620mg"
        },
        tips: ["Don't overcook shrimp - they cook very quickly", "Use good quality white wine for best flavor", "Toss pasta in sauce for maximum flavor absorption", "Add extra lemon for bright, fresh taste"]
    },{
        name: "Classic Beef Burger",
        description: "Juicy homemade burger with all the fixings",
        image: "gourmet beef burger with lettuce tomato cheese, professional food photography",
        imgCover: "./images/burger.jpeg",
        prepTime: "15 min",
        cookTime: "20 min",
        totalTime: 35,
        servings: "4 people",
        difficulty: "Easy",
        category: "American",
        ratingsAverage: 4.6,
        ratingsQuantity: 421,
        ingredients: ["500g ground beef (80/20)", "4 burger buns", "4 slices cheddar cheese", "Lettuce leaves", "Tomato slices", "Red onion, sliced", "Pickles", "Burger sauce or condiments"],
        instructions: ["Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.", "Season patties generously with salt and pepper on both sides.", "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.", "Add cheese slices in the last minute of cooking and cover to melt.", "Toast burger buns lightly on the grill or in a pan.", "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."],
        nutrition: {
            calories: "650 kcal",
            protein: "38g",
            carbs: "42g",
            fat: "35g",
            fiber: "2g",
            sodium: "920mg"
        },
        tips: ["Don't press down on burgers while cooking - keeps them juicy", "Make indent in center to prevent burger from puffing up", "Let patties rest for 2-3 minutes before serving", "Toast buns for better texture and flavor"]
    }, {
        name: "Caprese Sandwich",
        description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
        image: "caprese sandwich with pesto, italian sandwich, food photography",
        imgCover: "./images/sand.jpeg",
        prepTime: "10 min",
        cookTime: "5 min",
        totalTime: 15,
        servings: "2 people",
        difficulty: "Easy",
        category: "Italian",
        ratingsAverage: 4.5,
        ratingsQuantity: 189,
        ingredients: ["1 ciabatta bread", "200g fresh mozzarella, sliced", "2 large tomatoes, sliced", "Fresh basil leaves", "3 tablespoons pesto", "2 tablespoons balsamic glaze", "Olive oil", "Salt and pepper"],
        instructions: ["Slice ciabatta bread in half horizontally.", "Toast bread lightly until just crispy.", "Spread pesto on both sides of bread.", "Layer mozzarella slices, tomato slices, and fresh basil leaves.", "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.", "Close sandwich, cut in half, and serve immediately."],
        nutrition: {
            calories: "480 kcal",
            protein: "22g",
            carbs: "48g",
            fat: "22g",
            fiber: "3g",
            sodium: "680mg"
        },
        tips: ["Use ripe, in-season tomatoes for best flavor", "Buffalo mozzarella is traditional but harder to slice", "Toast bread lightly - not too crispy", "Add prosciutto or salami for a heartier sandwich"]
    }];




// var cartona='';
//  for(var i=0;i<meals.length;i++){
//   //  console.log(meals[i])
   
//     cartona+=` <div class="card bg-warning w-25 m-2" >
//   <div class="card-body">
//    <h3 class=" fw-bold text-2xl">code:${meals[i].name}</h3>
//     <p class="card-text">price:${meals[i].nutrition.calories}</p>
//  </div>
//  </div>`

//  }


//  document.getElementById('items').innerHTML=cartona

function getRandomMeal() {
  var index = Math.floor(Math.random() * meals.length);
  return meals[index];
}
var prep = parseInt(meals.prepTime);
  var cartona='';
function showMeal() {
  var meal = getRandomMeal();

  var cartona = `
    <div class="card mb-3">
      <div class="row g-0">
        <div class="col-md-5 position-relative">
          <img src="${meal.imgCover}" class="img-fluid rounded-start w-100 vh-100 position-relative cover" alt="${meal.name}">
          <div class='d-flex flex-wrap align-items-baseline position-absolute rating bg-white py-1 px-2'>
          <i class="fa-solid fa-star me-2" style="color: #FFD43B;"></i>
          <p class='text-dark me-2'>${meal.ratingsAverage}</p>
          <p class='text-muted'>(${meal.ratingsQuantity} reviews)</p>
          </div>


<div class='d-flex flex-wrap justify-content-md-around position-absolute cooking bg-white align-items-center ms-5 py-4'>
<div>
<i class="fa-solid fa-clock clock fs-4 ms-4"></i>
<p  class='text-muted text-center'>Prep Time</p>
<p class='text-dark fw-bold text-center'>${meal.prepTime}</p>
</div>
<div>
<i class="fa-solid fa-fire-burner fs-4 ms-4 fire"></i>
<p  class='text-muted text-center'>Cook Time</p>
<p class='text-dark fw-bold text-center'>${meal.cookTime}</p>
</div>
<div>
<i class="fa-solid fa-people-group fs-4 ms-4 people"></i>
<p  class='text-muted text-center'>Servings</p>
<p class='text-dark fw-bold text-center'>${meal.servings}</p>
</div>
</div>





        </div>
        <div class="col-md-7 ">
          <div class="card-body ms-3">
          <div class='d-flex flex-wrap mb-3 mt-2 '>
          <span class=' px-3 difficulty me-3 diffAndCat'>${meal.difficulty}</span>
          <span class=' px-3 category me-3 diffAndCat'>${meal.category}</span>
          </div>
            <div class='d-flex flex-wrap justify-content-between align-items-baseline'>
           <div>
            <h3 class="card-title">${meal.name}</h3>
            <p class="card-text para">${meal.description}</p></div>
            <div class='d-flex flex-wrap align-items-baseline'>
<div class='bookmark'>
<i class="fa-solid fa-bookmark me-2"></i></div>
<div class='bookmark'><i class="fa-solid fa-share-nodes me-3"></i>
</div>
            </div>
            </div>
             ${parseInt(meal.prepTime) > 45 ? `
  <div class="long-prep d-flex flex-wrap py-3 mt-3 ps-2">
   <div class='mt-2 me-3'><i class="fa-solid fa-lg fa-triangle-exclamation triangle"></i></div>
   <div> <h6 class='mb-1'>Extended prepration Time</h6>
    <p>This recipe requires more than 45 minutes to prepare. Plan accordingly!</p></div>
  </div>
` : ""}
<ul class="nav nav-pills mb-5 mt-5 ms-5" role="tablist">
  <li class="nav-item" role="presentation">
    <button class="nav-link active" id="tab-ing" data-bs-toggle="pill" data-bs-target="#pane-ing" type="button" role="tab"><i class="fa-solid fa-list-check me-2"></i>Ingredients</button>
  </li>
  <li class="nav-item" role="presentation">
    <button class="nav-link" id="tab-ins" data-bs-toggle="pill" data-bs-target="#pane-ins" type="button" role="tab"><i class="fa-solid fa-book-open me-2"></i>Instructions</button>
  </li>
  <li class="nav-item" role="presentation">
    <button class="nav-link" id="tab-nut" data-bs-toggle="pill" data-bs-target="#pane-nut" type="button" role="tab"><i class="fa-solid fa-chart-pie me-2"></i>Nutrition</button>
  </li>
   <li class="nav-item" role="presentation">
    <button class="nav-link" id="tab-nuts" data-bs-toggle="pill" data-bs-target="#pane-nuts" type="button" role="tab"><i class="fa-solid fa-lightbulb me-2"></i>Cheif Tips</button>
  </li>
</ul>

<div class="tab-content">
  <div class="tab-pane fade show active scroller " id="pane-ing" role="tabpanel">
    <ul class="list-group mb-3">
      ${meal.ingredients.map((i, index) => `
      <li class="list-group-item number num1 ">
        ${i}
        <span class="circle circle1">${index + 1}</span>
      </li>
    `
  )
  .join("")}
    </ul>
  </div>
  <div class="tab-pane fade scroller" id="pane-ins" role="tabpanel">
    <ul class="list-group mb-3 ">
    ${meal.instructions.map((i, index) => `
      <li class="list-group-item number num2  py-4 ">
        ${i}
        <span class="circle  circle2">${index + 1}</span>
      </li>
    `
  )
  .join("")}
    </ul>
  </div>
 <div class="tab-pane fade" id="pane-nut" role="tabpanel">
  <div class="row g-3">
    ${Object.entries(meal.nutrition)
      .map(
        ([key, val]) => `
        <div class="col-6">
          <div class="cal-box p-3 mb-3">
            <span class="cal-key"><i class="${icons[key]} me-2 py-2 "></i>${key}</span>
            <span">${val}</span>
          </div>
        </div>
      `
      )
      .join("")}
  </div>
</div>
<div class="tab-pane fade" id="pane-nuts" role="tabpanel">
  <div class="chef-tips row g-3 mt-3">
    ${meal.tips
    .map(
      (tip) => `
      <div class="col-12 ">
        <div class="tip-card px-3 py-4 position-relative">
         <span class='icon-correct'> <i class="fa-solid fa-check me-2 py-1 ms-2"></i></span>
          <span class="tip-text">${tip}</span>
        </div>
      </div>
    `
    )
    .join("")}
  </div>
</div>
 <button onclick="showMeal()" class="try mt-4">
   <i class="fa-solid fa-arrows-rotate me-2"></i> Try Another Reciepe
    </button>
</div>





            
          </div>
        </div>
      </div>
      
    </div>
   

   
  `;


  document.getElementById('items').innerHTML = cartona;
}

showMeal();