// testAI.js
import 'dotenv/config';
import { GoogleGenerativeAI } from '@google/genai';

const client = new GoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function testGenerateAI() {
  try {
    const modelsResponse = await client.listModels();
    console.log("Available models:");
    modelsResponse.models.forEach((model) => console.log(model.name));

    const modelName = modelsResponse.models[0].name;
    console.log("\nUsing model:", modelName);

    const prompt = "Give me 3 insights about the AI industry in 2 sentences each.";

    const response = await client.generateText({
      model: modelName,
      prompt,
    });

    console.log("\nAI Response:\n", response.candidates[0].output);
  } catch (err) {
    console.error("Error testing AI:", err);
  }
}

testGenerateAI();
