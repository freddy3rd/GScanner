import { GoogleGenerativeAI } from "@google/genai";

export async function gemini_ai() {
  const genAI = new GoogleGenerativeAI(
    process.env.EXPO_PUBLIC_GEMINI_API_KEY || "",
  );

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const result = await model.generateContent("Hello!");
  const text = result.response.text();
  console.log(text);
}
