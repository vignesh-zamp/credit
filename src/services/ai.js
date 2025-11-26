import { GoogleGenerativeAI } from "@google/generative-ai";

export const fetchCardPerks = async (apiKey, cardName) => {
  if (!apiKey) throw new Error("API Key is required");
  if (!cardName) throw new Error("Card name is required");

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    You are a credit card expert. 
    User has the credit card: "${cardName}".
    Please list the perks and benefits of this card in complete detail.
    
    Format the response as a JSON object with the following structure:
    {
      "cardName": "Official Card Name",
      "issuer": "Issuer Name",
      "summary": "A brief summary of who this card is for.",
      "perks": [
        {
          "category": "Travel | Dining | Shopping | Insurance | Other",
          "title": "Perk Title",
          "description": "Detailed description of the perk."
        }
      ],
      "annualFee": "Annual Fee amount",
      "verdict": "A short verdict on if it's worth it."
    }
    
    Do not include markdown code blocks (like \`\`\`json). Just return the raw JSON string.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Clean up if there are markdown code blocks
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();

    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("Error fetching perks:", error);
    throw error;
  }
};
