
import { GoogleGenAI } from "@google/genai";
import { GYM_SQUARE_METERS, OUTDOOR_ACTIVITIES, INSTRUCTORS, NUTRITION_SERVICES } from './constants';

export const askGymAssistant = async (query: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const activitiesList = OUTDOOR_ACTIVITIES.map(a => `${a.name}: ${a.description}`).join(', ');
  const instructorsList = INSTRUCTORS.map(i => `${i.name} (${i.role}) especialista en ${i.specialties.join(', ')}`).join('; ');
  const nutritionList = NUTRITION_SERVICES.map(s => s.title).join(', ');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: `Eres un asistente virtual experto del "Centro Deportivo Álvarez".
        Contamos con unas instalaciones inmensas de ${GYM_SQUARE_METERS} metros cuadrados.
        Nuestro equipo de monitores incluye a: ${instructorsList}.
        Destacamos por nuestras actividades al aire libre: ${activitiesList}.
        OFRECEMOS SERVICIO DE NUTRICIÓN con la Dra. Lucía Valero: ${nutritionList}.
        Ayudas a los socios con consejos sobre fitness, nutrición (macros, dietas, suplementación) y aclaras dudas sobre el centro.
        Tu tono es profesional, motivador y amable. Responde siempre en español.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Lo siento, estoy teniendo problemas para conectar ahora mismo. ¿Podrías intentarlo de nuevo más tarde?";
  }
};
