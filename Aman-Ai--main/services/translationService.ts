import { generateContentWithRetry } from './geminiService';
import { safeParse } from '../safeParse';

// Chunked, versioned, cached AI translation for the 100+ non-bundled languages.
// Bundled en/hi/es never come here (instant in useLocalization).
export const LOCALE_VERSION = 'v5-2026-12-19'; // bumped: garden + AI retry keys added

function flatten(obj: any, prefix = '', out: Record<string,string> = {}) {
  for (const [k,v] of Object.entries(obj||{})) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') flatten(v, key, out);
    else if (typeof v === 'string') out[key] = v;
  }
  return out;
}
function unflatten(flat: Record<string,string>) {
  const out: any = {};
  for (const [key,val] of Object.entries(flat)) {
    const parts = key.split('.'); let cur = out;
    parts.forEach((part,i)=>{ if(i===parts.length-1) cur[part]=val; else cur = cur[part] ??= {}; });
  }
  return out;
}

export const translateAll = async (source: object, targetLanguage: string, onProgress?: (partial:any)=>void): Promise<any> => {
    const cacheKey = `amandigitalcare-translation-${targetLanguage}-${LOCALE_VERSION}`;
    try {
        const cached = localStorage.getItem(cacheKey);
        if (cached) { const parsed = safeParse(cached, null); if (parsed) return parsed; }
    } catch {}
    const flat = flatten(source);
    const entries = Object.entries(flat);
    const CHUNK = 60;
    const result: Record<string,string> = { ...flat }; // per-string English fallback
    for (let i=0;i<entries.length;i+=CHUNK) {
        const chunk = Object.fromEntries(entries.slice(i,i+CHUNK));
        try {
            const prompt = `Translate every value of this JSON object into language code "${targetLanguage}". Keep keys and placeholders like {name} exactly. Brand names Aman/DASVORA and numbers 112/14416/911 unchanged. Legal/medical text: translate faithfully, do not change meaning, obligations or numbers. Respond ONLY with valid JSON.\n${JSON.stringify(chunk)}`;
            const response = await generateContentWithRetry({ model:'gemini-3-flash-preview', contents: prompt, config:{ responseMimeType:'application/json' } });
            const translated = JSON.parse(response.text?.trim() || '{}');
            for (const k of Object.keys(chunk)) if (typeof translated[k]==='string' && translated[k]) result[k]=translated[k];
            onProgress?.(unflatten(result));
        } catch (e) { console.error('translation chunk failed, keeping English for chunk', e); }
    }
    const nested = unflatten(result);
    try { localStorage.setItem(cacheKey, JSON.stringify(nested)); } catch {}
    return nested;
};
