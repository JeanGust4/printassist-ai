"use client";

import { useState, type FormEvent } from "react";
import type { Answer } from "../lib/rag";
import sources from "../data/sources.json";

const examples = [
  {model:"HP M404/M405", question:"Qual cartucho de toner é compatível com a HP M404 no Brasil?"},
  {model:"Canon G3010", question:"Como limpar a cabeça de impressão pelo painel?"},
  {model:"Epson L3250/L3251", question:"Como ativar o Wi-Fi Direct sem roteador?"},
  {model:"Epson L3250/L3251", question:"Estou com problemas no atolamento de papel."},
  {model:"Brother HL-L2350DW", question:"Como remover o papel atolado na bandeja principal?"},
];

export default function Home() {
  const [model, setModel] = useState(sources[0].model);
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<Answer>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [laboratory, setLaboratory] = useState(false);

  function clearResult() {
    setResult(undefined);
    setError("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    clearResult();
    try {
      const response = await fetch("/api/ask", {
        method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({model, question, laboratory}),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Não foi possível consultar os manuais.");
      setResult(data);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Não foi possível consultar os manuais.");
    } finally {
      setBusy(false);
    }
  }

  return <>
    <header><div className="frame bar"><a href="/" className="brand"><span className="mark" aria-hidden="true"><i></i></span>PrintAssist <b>AI</b></a><a href="#fontes">Biblioteca técnica <span aria-hidden="true">↗</span></a></div></header>
    <main className="frame">
      <section className="hero" aria-labelledby="intro">
        <h1 id="intro">Suporte técnico<br/><em>para sua impressora.</em></h1>
        <p>Descreva o problema e consulte orientações com referência ao manual oficial do seu modelo.</p>
      </section>
      <div className="workspace">
        <section className="card" aria-labelledby="consulta">
          <h2 id="consulta">Nova consulta</h2>
          <form onSubmit={submit}>
            <label htmlFor="model">Modelo da impressora</label>
            <select id="model" value={model} onChange={event => {setModel(event.target.value); clearResult();}} disabled={busy}>
              {sources.map(source => <option key={source.key}>{source.model}</option>)}
            </select>
            <label htmlFor="question">Qual é o problema?</label>
            <textarea id="question" placeholder={"Ex.: " + examples.find(example => example.model === model)?.question} value={question} onChange={event => {setQuestion(event.target.value); clearResult();}} required minLength={4} maxLength={800} rows={4} disabled={busy}/>
            <label className="lab-toggle"><input type="checkbox" checked={laboratory} onChange={event => setLaboratory(event.target.checked)} disabled={busy}/> Mostrar laboratório RAG</label>
            <button className="submit" disabled={busy || question.trim().length < 4}>{busy ? "Consultando manuais…" : "Consultar manuais"} <span aria-hidden="true">→</span></button>
          </form>
          <div aria-live="polite" aria-busy={busy}>
            {error && <p className="error" role="alert">{error}</p>}
            {result && <article className="result">
              <h3>{result.status === "respondida" ? "Orientação técnica" : "Limite da consulta"}</h3>
              <p>{result.answer}</p>
              {result.citations.length > 0 && <ol aria-label="Referências">{result.citations.map((source, index) => <li key={source.url + index}><a href={source.url} target="_blank" rel="noreferrer">{source.title}{source.page ? " · PDF, p. " + source.page : " · Manual on-line"} ↗</a></li>)}</ol>}
            </article>}
            {result?.laboratory && <details className="lab">
              <summary>Laboratório RAG</summary>
              <p>{result.laboratory.model} · {result.laboratory.embedding} · limite de {result.laboratory.topK} por busca</p>
              <p>Limiar de similaridade vetorial {result.laboratory.threshold.toLocaleString("pt-BR")} · {result.mode}</p>
              {result.laboratory.hits.length ? <ol>{result.laboratory.hits.map(hit =>
                <li key={hit.id}><a href={hit.url} target="_blank" rel="noreferrer">{hit.id}{hit.page !== null ? " · PDF, p. " + hit.page : " · Manual on-line"}</a>
                  <small>Similaridade {hit.similarity.toFixed(3)} · {hit.matches} termos · pontuação {hit.score.toFixed(3)}</small>
                </li>)}</ol> : <p>Esta consulta não retornou trechos candidatos.</p>}
            </details>}
          </div>
        </section>
        <aside className="card" aria-labelledby="examples">
          <h2 id="examples">Perguntas de exemplo</h2>
          {examples.map(example => <button type="button" className="example" key={example.question} disabled={busy} onClick={() => {
            setModel(example.model);
            setQuestion(example.question);
            clearResult();
            document.getElementById("question")?.focus();
          }}><small>{example.model}</small>{example.question}<span aria-hidden="true">↗</span></button>)}
        </aside>
      </div>
      <section id="fontes" className="sources" aria-labelledby="sources">
        <h2 id="sources">Biblioteca técnica</h2>
        <ul>{sources.map(source => <li key={source.key}><a href={source.url} target="_blank" rel="noreferrer">{source.model} ↗</a><small>{source.subject}</small></li>)}</ul>
      </section>
    </main>
    <footer><div className="frame">PrintAssist AI · Projeto acadêmico de Engenharia de Inteligência Artificial</div></footer>
  </>;
}
