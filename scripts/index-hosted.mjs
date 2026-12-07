import {readFile,writeFile} from "node:fs/promises";
import {embedWithGemini} from "../lib/gemini.ts";
const corpus=JSON.parse(await readFile(new URL("../data/corpus.hosted.json",import.meta.url),"utf8"));
const vectors=await embedWithGemini(corpus.map(row=>row.content));
const result=Object.fromEntries(corpus.map((row,index)=>[row.id,vectors[index].map(value=>Number(value.toFixed(7)))]));
await writeFile(new URL("../data/embeddings.hosted.json",import.meta.url),JSON.stringify(result)+"\n");
console.log(corpus.length+" notas originais indexadas em 384 dimensões.");
