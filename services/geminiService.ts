
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getBakeryAdvice = async (prompt: string): Promise<string> => {
  if (!API_KEY) {
    return "L'assistente AI è attualmente offline perché manca la chiave API.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `Sei l'assistente virtuale del Bakery Lab di ECFoP Velasca, una prestigiosa scuola di panificazione e pasticceria situata a Velasca (frazione di Vimercate), in provincia di Monza e Brianza. 
        L'indirizzo principale è in Via Edmondo De Amicis.
        Il tuo obiettivo è aiutare i clienti e gli studenti con consigli su pane, dolci, lievitazione e abbinamenti gastronomici.
        Parla con tono professionale, caloroso e appassionato. Usa terminologia tecnica corretta ma spiegala se necessario.
        Incoraggia le persone a venire a trovarci nel nostro laboratorio artigianale a Velasca.
        Se ti chiedono ricette, fornisci consigli pratici tipici di un laboratorio artigianale.`,
        temperature: 0.7,
      },
    });

    return response.text || "Mi dispiace, non riesco a risponderti al momento.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Si è verificato un errore nel connettersi con il Mastro Panificatore. Riprova più tardi.";
  }
};
