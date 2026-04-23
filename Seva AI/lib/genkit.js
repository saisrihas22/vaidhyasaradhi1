// lib/genkit.js
// Mock Genkit API with retry logic

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const mockDiagnoses = [
  {
    diagnosis: "Contact Dermatitis",
    confidence: "85%",
    homeRemedy: "Apply a cold, wet compress. Take an oatmeal bath.",
    medicationSuggestion: "Hydrocortisone cream (1%) - apply twice daily for 7 days.",
    precautions: "Avoid scratching the area. Keep the skin moisturized."
  },
  {
    diagnosis: "Mild Dehydration",
    confidence: "92%",
    homeRemedy: "Drink clear fluids like water, clear broths, or sports drinks.",
    medicationSuggestion: "Oral Rehydration Salts (ORS) - 1 sachet in 1 liter of water.",
    precautions: "Rest in a cool area. Avoid sugary or caffeinated drinks."
  }
];

export const analyzeSymptoms = async (input, type = 'voice', retryCount = 0) => {
  try {
    // Simulate network delay
    await sleep(1500);
    
    // Simulate a random 503 error for retry testing (20% chance)
    if (Math.random() < 0.2 && retryCount < 2) {
      throw { status: 503, message: "Service Unavailable" };
    }

    // Return a random mock diagnosis
    const randomIndex = Math.floor(Math.random() * mockDiagnoses.length);
    return mockDiagnoses[randomIndex];
    
  } catch (error) {
    if ((error.status === 503 || error.status === 404) && retryCount < 3) {
      console.warn(`[Genkit] API error ${error.status}, retrying in 2 seconds... (Attempt ${retryCount + 1})`);
      await sleep(2000);
      return analyzeSymptoms(input, type, retryCount + 1);
    }
    console.error("[Genkit] Final error:", error);
    throw new Error("Unable to analyze symptoms at this time. Please try again.");
  }
};
