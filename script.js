const searchBox = document.querySelector('.searchbox');
const searchBtn= document.querySelector('.searchBtn');
const recipeContainer = document.querySelector('.recipe-container');
const recipeDetailsContent = document.querySelector('.recipe-details-content');
const recipeClosebtn = document.querySelector('.recipe-close-btn');





const fetchRecipes = async (query) => {
    recipeContainer .innerHTML ="<h2>Fetching Recipes ...<h2>";
    try {
    const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const response = await data.json();

    recipeContainer.innerHTML ="";

    response.meals.forEach(meal => {
        const recipeDiv =document.createElement('div');
        recipeDiv. classList.add('recipe');
        recipeDiv.innerHTML =   `
        <img src="${meal.strMealThumb}">
        <h3>${meal.strMeal}</h3>
        <p><span>${meal.strArea}</span> Dish </p>
        <p>Belongs to <span> ${meal.strCategory}</span> Category</p>
        `
        const button = document.createElement('button');
        button.textContent = "view Recipe";
        recipeDiv.appendChild(button);

        button.addEventListener('click', ()=>{
            openRecipePopup(meal);
        });


        recipeContainer.appendChild(recipeDiv);
        
    });


    

} catch(error){
    recipeContainer .innerHTML ="<h2> Oops!Abhi Nahi hai Sorry......__<h2>";
}
}
const fetchIngredients = (meal) =>{
    let ingredentsList ="";
    for(let i=1;i<=20;i++){
        const ingredent = meal[`strIngredient${i}`];
        if(ingredent){
            const measure = meal[`strMeasure${i}`];
            ingredentsList += `<li>${measure} ${ingredent}</li>`
        }
        else{
            break;
            
        }
  
    }
    return ingredentsList;
}

const openRecipePopup =(meal) => {
    recipeDetailsContent.innerHTML=`
    <h2 class="recipeName">${meal.strMeal}</h2>
    <h3>Ingredents :</h3>
    <ul class="ingredientList">${fetchIngredients(meal)}</ul>

    <div class="recipeInstructions">
    <h3>Instructions :</h3>
    <p>${meal.strInstructions}</p>
    </div>
    `
    recipeDetailsContent.parentElement.style.display ="block";
}
recipeClosebtn.addEventListener('click',()=>{
    recipeDetailsContent.parentElement.style.display = "none";
});

    
searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();
  if (!query) {
    recipeContainer.innerHTML = "<h2>Type the meal in the search box...</h2>";
    return;
  }
  fetchRecipes(searchInput);
    recipeDetailsContent.parentElement.style.display ="none";
});

searchBtn. addEventListener('click', (e) => {
    e.preventDefault();
    const searchInput = searchBox.value.trim();
    if(!searchInput){
        recipeContainer.innerHTML =`<h2>Type the meal in the search box.</h2>`;
        return;
    }
    fetchRecipes(searchInput);
    
    
});