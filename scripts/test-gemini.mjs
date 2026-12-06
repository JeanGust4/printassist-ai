import assert from "node:assert/strict";
import {generateGemini, GeminiKeyMissing, GeminiUnavailable} from "../lib/gemini.ts";
const fake = "chave-sintetica-de-teste";
const initial = process.env.GEMINI_API_KEY;
const schema = {type:"object"};
try {
  delete process.env.GEMINI_API_KEY;
  await assert.rejects(generateGemini("instruções","pergunta",schema,async()=>{throw new Error("requisição indevida")}),GeminiKeyMissing);
  process.env.GEMINI_API_KEY = fake;
  const actual = await generateGemini("instruções","pergunta e trecho sintético",schema,async(url,options)=>{
    assert.equal(url,"https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent");
    assert.equal(options.headers["x-goog-api-key"],fake);
    const body = JSON.parse(options.body);
    assert.equal(body.contents[0].parts[0].text,"pergunta e trecho sintético");
    assert.equal(body.systemInstruction.parts[0].text,"instruções");
    assert.deepEqual(body.generationConfig.responseJsonSchema,schema);
    return Response.json({candidates:[{finishReason:"STOP",content:{parts:[{thought:true,text:"ignorar"},{text:'{"answer":"resultado","sources":[1]}'}]}}]});
  });
  assert.deepEqual(JSON.parse(actual),{answer:"resultado",sources:[1]});
  await assert.rejects(generateGemini("","",schema,async()=>new Response("",{status:429})),GeminiUnavailable);
  assert.equal(await generateGemini("","",schema,async()=>Response.json({candidates:[{finishReason:"MAX_TOKENS"}]})),"");
  console.log("Gemini: contrato simulado, ausência de chave, cota e saída truncada verificados.");
} finally {
  if (initial === undefined) delete process.env.GEMINI_API_KEY;
  else process.env.GEMINI_API_KEY=initial;
}
