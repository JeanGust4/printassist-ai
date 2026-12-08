import { GeminiKeyMissing, GeminiUnavailable } from "../../../lib/gemini";
import { answerQuestion, IndexNotLoaded, LocalModelUnavailable } from "../../../lib/rag";
import sources from "../../../data/sources.json";

export const runtime = "nodejs";
export const maxDuration = 55;
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return Response.json({error: "Origem da consulta inválida."}, {status: 403});
  const reader = request.body?.getReader();
  const decoder = new TextDecoder();
  let payload = "";
  let total = 0;
  if (reader) {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      total += value.length;
      if (total > 4096) {
        await reader.cancel();
        return Response.json({error: "Pergunta muito longa."}, {status: 413});
      }
      payload += decoder.decode(value, {stream: true});
    }
    payload += decoder.decode();
  }
  let input;
  try { input = JSON.parse(payload); } catch { return Response.json({error: "Envie uma pergunta válida."}, {status: 400}); }
  const question = typeof input?.question === "string" ? input.question.trim() : "";
  if (question.length < 4 || question.length > 800 || !sources.some(item => item.model === input?.model)) {
    return Response.json({error: "Escolha um modelo e escreva uma pergunta de 4 a 800 caracteres."}, {status: 400});
  }
  try {
    return Response.json(await answerQuestion(question, input.model, input.laboratory === true), {headers: {"Cache-Control": "no-store"}});
  } catch (error) {
    if (error instanceof GeminiKeyMissing) {
      return Response.json({error: "Configure a chave do Gemini no arquivo .env.local do servidor e reinicie o PrintAssist AI."}, {status: 503});
    }
    if (error instanceof GeminiUnavailable) {
      return Response.json({error: "O Gemini está indisponível. Verifique a chave, a conexão e a cota do projeto."}, {status: 503});
    }
    if (error instanceof IndexNotLoaded) {
      return Response.json({error: "A base de consulta do Supabase não está carregada. Execute scripts/load-supabase.mjs com o papel de escrita."}, {status: 503});
    }
    if (error instanceof LocalModelUnavailable) {
      return Response.json({error: "O modelo local está indisponível. Confira se o Ollama está em execução e se os modelos estão instalados."}, {status: 503});
    }
    return Response.json({error: "A base de consulta está indisponível. Verifique a configuração local do projeto."}, {status: 503});
  }
}
