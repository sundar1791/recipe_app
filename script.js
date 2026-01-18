const searchButton = document.getElementById('searchButton');
const recipeOutput = document.getElementById('recipeOutput'); 
searchButton.addEventListener('click', () => {
    // This code will run when the button is clicked

    const mealType = document.getElementById('mealType').value;
    const cuisine = document.getElementById('cuisine').value;
    const proteinType = document.getElementById('proteinType').value;
    const numIngredients = document.getElementById('numIngredients').value; 

    // Construct the prompt for the Gemini API
    const prompt = `Give an easy, step-by-step ${cuisine} recipe for ${mealType}, that is based on ${proteinType} and contains ${numIngredients} number of ingredients.`;

    // For now, let's just display the prompt in the console
    console.log(prompt); 
    
    // Make API call to your backend
    fetch('/getRecipe', { 
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt: prompt })
    })
    .then(response => { 
    // Check if the response is okay
    if (!response.ok) {  
        throw new Error('Network response was not ok');
    }
    return response.json(); // Parse the response as JSON
    console.log(data)
})
   .then(data => {
    // Check if 'data' and 'data.choices' and 'data.choices[0]' are defined before accessing 'data.choices[0].text'
    const recipe = data && data.choices && data.choices[0] ? data.choices[0].text : "No recipe found."; 
    // Split the recipe into lines
    const recipeLines = data.recipe.split('\n');

    // Create an HTML string with formatting
    let recipeHTML = "";
    for (const line of recipeLines) {
        // Add <br> tags for line breaks, <h3> for headings, etc.
        if (line.trim() === "") {  // Skip empty lines
            continue; 
        } else if (line.startsWith("*")) {
            recipeHTML += "<h3>" + line.substring(1).trim() + "</h3>";
        } else {
            recipeHTML += line.trim() + "<br>";
        }
    }

    recipeOutput.innerHTML = recipeHTML; 
})

    .catch(error => {
        console.error('Error fetching recipe:', error);
        recipeOutput.innerHTML = "Error getting recipe. Please try again."; 
    });
});