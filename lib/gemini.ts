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

export const geminiEmbeddingModel = "gemini-embedding-001";
export async function embedWithGemini(values: string[], query = false): Promise<number[][]> {
  const key = getGeminiKey();
  try {
    const model = "models/" + geminiEmbeddingModel;
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/" + model + ":batchEmbedContents", {
      method: "POST", headers: {"Content-Type": "application/json", "x-goog-api-key": key},
      signal: AbortSignal.timeout(18000),
      body: JSON.stringify({requests: values.map(text => ({model, content: {parts:[{text}]},
        taskType: query ? "RETRIEVAL_QUERY" : "RETRIEVAL_DOCUMENT", outputDimensionality:384}))}),
    });
    if (!response.ok) throw new Error("Falha ao gerar embeddings");
    const data = await response.json() as {embeddings?: {values: number[]}[]};
    const rows = data.embeddings?.map(item => item.values);
    if (!rows || rows.length !== values.length || rows.some(vector => vector.length !== 384 || vector.some(value => !Number.isFinite(value)))) {
      throw new Error("Vetores incompatíveis");
    }
    return rows;
  } catch {
    throw new GeminiUnavailable();
  }
}
