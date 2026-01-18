import { config } from 'dotenv'; 
config();
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Import the Google Generative AI library
import  { GoogleGenerativeAI } from'@google/generative-ai'; 

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = 8080;

app.use(express.json());  

app.use(express.static(path.join(__dirname, '.'))); 

app.post('/getRecipe', async (req, res) => {
    const prompt = req.body.prompt;

    try {
        const client = new GoogleGenerativeAI(process.env.API_KEY);

        // Get the model instance first
        const model = client.getGenerativeModel({ model: 'models/gemini-pro' }); // Use the correct model name

        // Then call generateContent on the model instance
        const response = await model.generateContent(prompt); 

        // Extract the recipe from the response
        const recipe = response && response.response ? response.response.text() : "No recipe found.";
        console.log(response)
        res.json({ recipe: recipe });

    } catch (error) {
        console.error('Error calling Gemini API:', error);
        res.status(500).json({ error: 'Failed to get recipe' });
    }
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
