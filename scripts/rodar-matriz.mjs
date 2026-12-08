// Pede a chave do Gemini no terminal (sem exibir o que é digitado), grava o .env.local,
// sobe o servidor em modo hospedado, roda a matriz de testes e encerra o servidor.
// Uso, na pasta do projeto:  node scripts/rodar-matriz.mjs
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const envPath = join(root, ".env.local");
const port = 3000;
const origin = `http://127.0.0.1:${port}`;
const output = "docs/resultados-revisao.json";
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const keyPattern = /^AIza[0-9A-Za-z_-]{20,}$/;

function askHidden(question) {
  return new Promise(resolve => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    const write = rl._writeToOutput;
    rl._writeToOutput = text => {
      if (!rl.muted) write.call(rl, text);
      else if (text.includes("\n") || text.includes("\r")) process.stdout.write("\n");
    };
    rl.question(question, answer => {
      rl.close();
      process.stdout.write("\n");
      // Remove espaços, quebras de linha, aspas e caracteres invisíveis que costumam vir na colagem.
      resolve(answer.replace(/[\s"'`​-‍﻿]/g, ""));
    });
    rl.muted = true;
  });
}

function currentKey() {
  if (!existsSync(envPath)) return "";
  const match = readFileSync(envPath, "utf8").match(/^GEMINI_API_KEY=(.*)$/m);
  return match ? match[1].trim() : "";
}

function saveKey(key) {
  let text = existsSync(envPath)
    ? readFileSync(envPath, "utf8")
    : readFileSync(join(root, ".env.example"), "utf8");
  text = /^GEMINI_API_KEY=.*$/m.test(text)
    ? text.replace(/^GEMINI_API_KEY=.*$/m, `GEMINI_API_KEY=${key}`)
    : `${text.trimEnd()}\nGEMINI_API_KEY=${key}\n`;
  writeFileSync(envPath, text);
}

async function waitForServer(timeoutMs = 180_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const response = await fetch(origin);
      if (response.status === 200) return true;
    } catch {
      // servidor ainda não está pronto
    }
    await new Promise(resolve => setTimeout(resolve, 1500));
  }
  return false;
}

function stopServer(server) {
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
  } else {
    try { process.kill(-server.pid, "SIGTERM"); } catch { /* já encerrado */ }
  }
}

async function main() {
  if (!existsSync(join(root, "node_modules"))) {
    console.log("Instalando dependências (npm ci)...");
    const install = spawnSync(npm, ["ci"], { cwd: root, stdio: "inherit", shell: true });
    if (install.status !== 0) throw new Error("npm ci falhou. Veja a mensagem acima.");
  }

  if (!keyPattern.test(currentKey())) {
    console.log("Cole sua chave do Gemini (começa com AIza). Ela não aparece na tela.");
    const key = await askHidden("Chave: ");
    if (!keyPattern.test(key)) {
      // Diagnóstico sem revelar a chave: só tamanho e início.
      const starts = key.startsWith("AIza") ? "sim" : "não";
      throw new Error(
        `A chave não tem o formato esperado. Caracteres recebidos: ${key.length}. ` +
        `Começa com "AIza": ${starts}. Uma chave do Gemini tem cerca de 39 caracteres e começa com AIza. ` +
        "Copie a chave de novo no painel do Google AI Studio e rode o script outra vez.");
    }
    saveKey(key);
    console.log("Chave salva em .env.local (esse arquivo não vai para o Git).");
  } else {
    console.log("Chave já configurada em .env.local.");
  }

  console.log("Subindo o servidor em modo hospedado...");
  const server = spawn(npm, ["run", "dev", "--", "--port", String(port)], {
    cwd: root,
    shell: true,
    detached: process.platform !== "win32",
    env: { ...process.env, RAG_CORPUS: "hosted" },
    stdio: "ignore",
  });

  try {
    if (!(await waitForServer())) throw new Error("O servidor não respondeu em 3 minutos.");
    console.log("Rodando a matriz de testes (pode levar alguns minutos)...\n");
    const run = spawnSync(process.execPath, ["scripts/evaluate.mjs", origin, output], { cwd: root, stdio: "inherit" });
    console.log(run.status === 0
      ? `\nMatriz concluída. Resultado completo em ${output}.`
      : `\nA matriz terminou com falhas. Resultado em ${output}. Mande a saída do terminal para análise.`);
    process.exitCode = run.status ?? 1;
  } finally {
    stopServer(server);
  }
}

main().catch(error => {
  console.error("\nErro:", error.message);
  process.exitCode = 1;
});
