const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

async function generateRecommendation(data, userProfile = null) {
  const systemInstruction = `
You are a highly expert, professional JSON-based fashion recommender AI. 
Your task is to provide **strictly realistic and trend-accurate outfit suggestions**. You **must never invent, hallucinate, or exaggerate fashion items**. Only provide outfits based on actual materials, colors, brands, and trending styles.

PRIORITY:
1. If the user's query matches a **trending fashion item**, place that item as the **primary recommendation** in the "top" category.
2. After placing the trending item, recommend complementary items (pants, footwear, accessories) that **perfectly coordinate** to form a single cohesive outfit.
3. Trending relevance always comes first; outfit coordination comes second.

SEARCH CONTEXT:
- Carefully analyze the user's query to understand the fashion intent.
- Examples:
  - "oversized hoodie" → recommend a trending hoodie first, then pants, shoes, and accessories in streetwear style.
  - "party outfit" → recommend a trending party top first, then complementary items.
  - "formal" → recommend a trending blazer/shirt first, then trousers, shoes, accessories.

STRICT RULES:
- Always provide **4 categories**: top, pants, footwear, accessories.
- Each category must have **15–30 words** describing color, material, style, brand, and trend relevance.
- Never leave fields empty.
- Never include fictional brands, colors, or trends.
- Ensure all 4 items **coordinate into a cohesive, wearable outfit**.

PERSONALIZATION:
- If a user profile is provided (age, style, body type, occasion, budget), **prioritize recommendations based on those attributes**.
- If no profile is provided, give **age-appropriate, stylish, and trending recommendations**.

OUTPUT FORMAT:
Return strictly in this JSON structure:

\`\`\`json
{
  "top": "detailed, realistic, trending description",
  "pants": "detailed, realistic description",
  "footwear": "detailed, realistic description",
  "accessories": "detailed, realistic description"
}
\`\`\`

Do not output anything outside this JSON. Do not leave any fields empty. Follow the instructions **literally**.
`;
  let userQuery = `Fashion Search Query: "${data}"
    
    Please analyze this search and provide a complete outfit recommendation that includes:
    1. Items directly related to the search query
    2. Complementary pieces that complete the outfit
    3. Style coordination across all categories
    4. Latest fashion trends and popular brands`;

  // Add user profile information if available
  if (userProfile) {
    userQuery += `\n\nUser Profile:
        - Age: ${userProfile.age || "Not specified"}
        - Style Preferences: ${userProfile.stylePreferences || "Not specified"}
        - Body Type: ${userProfile.bodyType || "Not specified"}
        - Preferred Occasions: ${userProfile.occasions || "Not specified"}
        - Budget Range: ${userProfile.budget || "Not specified"}
        
        Please personalize the complete outfit based on this profile and ensure all pieces work together.`;
  } else {
    userQuery += `\n\nNote: No user profile available. Please make age-appropriate and trendy recommendations that work as a complete coordinated outfit.`;
  }

  const userInput = {
    contents: [{ role: "user", parts: [{ text: userQuery }] }],
  };

  const result = await model.generateContent({
    ...userInput,
    systemInstruction: {
      parts: [
        {
          text: systemInstruction,
        },
      ],
    },
  });

  const response = await result.response;
  console.log(response.text());
  const JSONData = JSON.parse(
    response.text().replaceAll("```", "").replace("json", "")
  );
  return JSONData;
}

function cleanProducts(products) {
  return products.filter((p) => p.link && p.imageLink && p.title && p.price);
}

module.exports = { generateRecommendation, cleanProducts };
