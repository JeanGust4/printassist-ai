// Carrega o índice no PostgreSQL/Supabase. Usa um papel de escrita, separado do papel da aplicação.
// Uso: DATABASE_LOAD_URL=... node scripts/load-supabase.mjs            (vetores hospedados, 384 dimensões)
//      DATABASE_LOAD_URL=... node scripts/load-supabase.mjs --local   (vetores do Ollama, com corpus.local.json)
import { readFile } from "node:fs/promises";
import postgres from "postgres";

const url = process.env.DATABASE_LOAD_URL || process.env.DATABASE_URL;
if (!url) throw new Error("Defina DATABASE_LOAD_URL com um papel que possa escrever em printassist.chunks.");
const local = process.argv.includes("--local");
const root = new URL("../", import.meta.url);
const read = async path => JSON.parse(await readFile(new URL(path, root), "utf8"));
const corpus = await read(local ? "data/corpus.local.json" : "data/corpus.hosted.json");
const unique = text => [...new Set((text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().match(/[a-z0-9]{3,}/g)) ?? [])].join(" ");

async function ollamaEmbed(values) {
  const response = await fetch("http://127.0.0.1:11434/api/embed", {
    method: "POST", headers: {"Content-Type": "application/json"},
    body: JSON.stringify({model: process.env.OLLAMA_EMBED_MODEL || "embeddinggemma", input: values, dimensions: 384}),
  });
  if (!response.ok) throw new Error("O Ollama recusou a requisição de embeddings.");
  const {embeddings} = await response.json();
  if (embeddings.length !== values.length || embeddings.some(row => row.length !== 384)) throw new Error("Dimensão inválida do modelo");
  return embeddings;
}

const vectors = new Map();
if (local) {
  for (let i = 0; i < corpus.length; i += 16) {
    const batch = corpus.slice(i, i + 16);
    const rows = await ollamaEmbed(batch.map(item => item.content));
    batch.forEach((item, index) => vectors.set(item.id, rows[index]));
  }
} else {
  const hosted = await read("data/embeddings.hosted.json");
  for (const item of corpus) {
    const vector = hosted[item.id];
    if (vector?.length !== 384) throw new Error("Vetor hospedado ausente ou inválido: " + item.id);
    vectors.set(item.id, vector);
  }
}

const insert = "insert into printassist.chunks(id, model, content, search_text, embedding) values ($1,$2,$3,$4,$5::extensions.vector) " +
  "on conflict (id) do update set model=excluded.model, content=excluded.content, search_text=excluded.search_text, embedding=excluded.embedding";
const db = postgres(url, {max: 1, prepare: false, ssl: process.env.DATABASE_SSL === "disable" ? false : "verify-full"});
try {
  await db.begin(async trx => {
    await trx.unsafe("select pg_advisory_xact_lock(388404)");
    for (const item of corpus) {
      await trx.unsafe(insert, [item.id, item.model, item.content, unique(item.content), JSON.stringify(vectors.get(item.id))]);
    }
  });
  console.log(`${corpus.length} trechos carregados em printassist.chunks.`);
} finally {
  await db.end();
}
