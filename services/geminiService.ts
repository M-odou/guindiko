
import { GoogleGenAI, Type } from "@google/genai";
import { StudentProfile, AcademicScores, QuizAnswer, OrientationResults } from "../types";
import { QUIZ_QUESTIONS } from "../constants";

export const analyzeProfile = async (
  profile: StudentProfile,
  scores: AcademicScores,
  answers: QuizAnswer[]
): Promise<OrientationResults> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  // Map answers to question text for context
  const detailedAnswers = answers.map(a => {
    const q = QUIZ_QUESTIONS.find(qq => qq.id === a.questionId);
    const opt = q?.options.find(o => o.value === a.value);
    return `Q: ${q?.text} | A: ${opt?.label} (Catégorie: ${q?.category})`;
  }).join("\n");

  const prompt = `
    En tant qu'expert en orientation scolaire pour les élèves de 11 à 15 ans, analyse le profil suivant :
    
    NOM : ${profile.name}
    ÂGE : ${profile.age}
    CLASSE : ${profile.grade}
    
    NOTES SCOLAIRES (sur 20) :
    Mathématiques: ${scores.mathematics}
    Français: ${scores.french}
    Sciences: ${scores.sciences}
    Technologie: ${scores.technology}
    Langues: ${scores.languages}
    
    RÉPONSES AU QUESTIONNAIRE D'INTÉRÊTS :
    ${detailedAnswers}
    
    Génère une recommandation d'orientation personnalisée.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mainTrack: { type: Type.STRING, description: "La filière principale recommandée (ex: Générale, Technologique, Professionnelle spécifique)" },
            secondaryTrack: { type: Type.STRING, description: "Une alternative ou spécialité intéressante" },
            careerSuggestions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "3 métiers adaptés à son profil" 
            },
            strengths: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "3 ou 4 forces identifiées chez l'élève" 
            },
            personalizedAdvice: { type: Type.STRING, description: "Un court paragraphe d'encouragement et de conseil" }
          },
          required: ["mainTrack", "secondaryTrack", "careerSuggestions", "strengths", "personalizedAdvice"]
        }
      }
    });

    const resultText = response.text || "{}";
    return JSON.parse(resultText) as OrientationResults;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Désolé, une erreur est survenue lors de l'analyse de ton profil.");
  }
};
