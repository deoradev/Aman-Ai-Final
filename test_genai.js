const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({ apiKey: 'dummy', baseUrl: 'http://localhost:3000/api/proxy' });
console.log(ai.models.client.baseUrl);
