// lib/googleAI.js
const { GoogleGenerativeAI } = require("@google-ai/generativelanguage");

const client = new GoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
});

module.exports = { client };
