import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure GEMINI_API_KEY is available in the environment
const apiKey = process.env.GEMINI_API_KEY;

// We use the proxy if API key isn't provided directly
const ai = new GoogleGenAI({ 
  apiKey: apiKey || "dummy", 
  httpOptions: {
    baseUrl: apiKey ? undefined : "http://localhost:3000/api/proxy",
  }
});

const targetLang = process.argv[2];

if (!targetLang) {
  console.error("Usage: node scripts/translate.js <target_language_code>");
  console.error("Example: node scripts/translate.js fr");
  process.exit(1);
}

async function run() {
  const enFilePath = path.join(__dirname, "../Aman-Ai--main/locales/en.json");
  const targetFilePath = path.join(__dirname, `../Aman-Ai--main/locales/${targetLang}.json`);

  if (!fs.existsSync(enFilePath)) {
    console.error(`ERROR: Source file not found at ${enFilePath}`);
    process.exit(1);
  }

  console.log(`Reading source file...`);
  const enJson = JSON.parse(fs.readFileSync(enFilePath, "utf8"));
  
  const prompt = `
  You are an expert translation service. Your task is to translate the values of the following JSON object into the specified target language.
  
  RULES:
  1.  Translate ALL string values.
  2.  Preserve the exact JSON structure, including all keys and nesting.
  3.  Do not translate the keys themselves, only the string values.
  4.  For strings containing placeholders like "{name}" or "{count}", keep these placeholders exactly as they are in the translated string.
  5.  Respond ONLY with the translated JSON object. Do not include any extra text, explanations, or markdown code fences like \`\`\`json. Your entire response must be a single, valid JSON object.

  TARGET LANGUAGE: ${targetLang}

  JSON TO TRANSLATE:
  ${JSON.stringify(enJson, null, 2)}
  `;

  try {
    console.log(`Sending en.json to Gemini for translation to '${targetLang}'... This may take a moment.`);
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const translatedText = response.text?.trim() || "{}";
    
    // Test validity
    JSON.parse(translatedText);
    
    fs.writeFileSync(targetFilePath, translatedText, "utf8");
    console.log(`Success! Translation saved to ${targetFilePath}`);
    
  } catch (error) {
    console.error("ERROR during translation:", error);
    process.exit(1);
  }
}

run();
