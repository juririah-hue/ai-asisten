import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Metode tidak diizinkan."
    });
  }

  try {
    const message = req.body?.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Pertanyaan tidak boleh kosong."
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "API Key belum dipasang di Vercel."
      });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const result = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: message
    });

    return res.status(200).json({
      reply: result.text || "Maaf, AI belum memberikan jawaban."
    });

  } catch (error) {
    console.error("Gemini API error:", error);

    return res.status(500).json({
      error: "Gagal menghubungkan ke AI. Silakan coba lagi."
    });
  }
}
