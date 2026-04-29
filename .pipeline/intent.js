import OpenAI from "openai";

console.log("🔥 INTENT FILE LOADED");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function extractIntent(prompt) {
  console.log("🔥 REAL AI FUNCTION CALLED");

  const response = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    temperature: 0,
    messages: [
      {
        role: "system",
        content: `
Return ONLY valid JSON:
{
  "app_type": string,
  "features": string[],
  "roles": string[]
}
        `,
      },
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const text = response.choices[0].message.content;

  return JSON.parse(text);
}