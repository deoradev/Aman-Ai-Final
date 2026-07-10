const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({ apiKey: 'dummy', httpOptions: { baseUrl: 'http://localhost:3000/api/proxy' } });
ai.models.generateContent({ model: 'gemini-2.5-flash', contents: 'hello' })
  .then(res => console.log('Response:', res.text.substring(0, 50)))
  .catch(e => console.error('Error:', e.message));
