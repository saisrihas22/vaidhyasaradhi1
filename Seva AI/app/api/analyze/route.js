import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  try {
    const body = await req.json();
    const { type, input } = body; // type is 'image' or 'voice', input is base64 string or text

    if (!input) {
      return new Response(JSON.stringify({ error: "Missing input" }), { status: 400 });
    }

    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      }
    });

    const prompt = `
      You are an expert AI medical assistant for the Vaidhya Saradhi platform.
      Analyze the provided ${type === 'image' ? 'image of a medical test report, X-ray, or physical symptom' : 'symptom description'}.
      
      You must respond ONLY with a JSON object containing these exact keys:
      - "diagnosis": A short string stating the most likely diagnosis or report summary in simple terms.
      - "confidence": A string percentage (e.g., "85%").
      - "homeRemedy": A string describing a simple, accessible home remedy or lifestyle advice.
      - "medicationSuggestion": A string suggesting over-the-counter medication or "Consult Doctor".
      - "precautions": A string with important warnings or precautions.
    `;

    let result;

    if (type === 'image') {
      let base64Data = input;
      let mimeType = "image/jpeg";
      
      const match = input.match(/^data:([^;]+);base64,(.+)$/);
      if (match) {
        mimeType = match[1];
        base64Data = match[2];
      }

      const imagePart = {
        inlineData: {
          data: base64Data,
          mimeType
        }
      };

      result = await model.generateContent([prompt, imagePart]);
    } else {
      result = await model.generateContent([prompt, "User input: " + input]);
    }

    const responseText = result.response.text();
    const diagnosisData = JSON.parse(responseText);

    return new Response(JSON.stringify(diagnosisData), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error("Gemini API Error:", error);
    return new Response(JSON.stringify({ error: "Failed to analyze symptoms.", details: error.message }), { status: 500 });
  }
}
