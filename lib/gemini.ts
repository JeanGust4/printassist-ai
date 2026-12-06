export const geminiModel = "gemini-3.1-flash-lite";
export class GeminiUnavailable extends Error {}
export class GeminiKeyMissing extends Error {}

export function getGeminiKey() {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) throw new GeminiKeyMissing();
  return key;
}

export async function generateGemini(system: string, prompt: string, schema: object, request = fetch): Promise<string> {
  const key = getGeminiKey();
  try {
    const response = await request("https://generativelanguage.googleapis.com/v1beta/models/" + geminiModel + ":generateContent", {
      method: "POST",
      headers: {"Content-Type": "application/json", "x-goog-api-key": key},
      body: JSON.stringify({
        systemInstruction: {parts: [{text: system}]},
        contents: [{role: "user", parts: [{text: prompt}]}],
        generationConfig: {responseMimeType: "application/json", responseJsonSchema: schema, maxOutputTokens: 1024},
      }),
      signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok) throw new Error("Falha no provedor");
    const payload = await response.json() as {candidates?: {finishReason?: string; content?: {parts?: {text?: string; thought?: boolean}[]}}[]};
    const candidate = payload.candidates?.[0];
    if (!candidate || candidate.finishReason !== "STOP") return "";
    return candidate.content?.parts?.filter(part => !part.thought).map(part => part.text ?? "").join("") ?? "";
  } catch {
    throw new GeminiUnavailable();
  }
}
