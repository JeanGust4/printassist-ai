"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import type { Answer } from "../lib/rag";
import sources from "../data/sources.json";
import { HeroNetwork } from "./hero-network";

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
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      const preferred = localStorage.getItem("printassist-theme") === "dark";
      document.documentElement.dataset.theme = preferred ? "dark" : "light";
      setDark(preferred);
    } catch {
      // O botão permanece disponível quando o navegador bloqueia o armazenamento.
    }
  }, []);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    setDark(next);
    try { localStorage.setItem("printassist-theme", next ? "dark" : "light"); } catch {}
  }

  const selected = sources.find(source => source.model === model) ?? sources[0];
  const suggestions = examples.filter(example => example.model === model);
  const canSubmit = !busy && question.trim().length >= 4;

  function clearResult() {
    setResult(undefined);
    setError("");
  }

  function selectModel(value: string) {
    setModel(value);
    clearResult();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;
    setBusy(true);
    clearResult();
    try {
      const response = await fetch("/api/ask", {
        method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({model, question, laboratory}),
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
    <a className="skip-link" href="#consulta">Pular para a consulta</a>
    <header className="topbar">
      <div className="frame bar">
        <a href="#inicio" className="brand"><span className="mark" aria-hidden="true"><i/></span>PrintAssist <b>AI</b></a>
        <nav aria-label="Navegação principal">
          <a href="#fontes">Biblioteca técnica</a>
          <button type="button" className="theme-toggle" aria-label="Modo escuro" aria-pressed={dark} title={dark ? "Ativar modo claro" : "Ativar modo escuro"} onClick={toggleTheme}>
            <span className={dark ? "theme-sun" : "theme-moon"} aria-hidden="true"/>
          </button>
        </nav>
      </div>
    </header>
    <main className="frame" id="inicio">
      <section className="hero" aria-labelledby="intro">
        <HeroNetwork/>
        <div className="hero-copy">
          <h1 id="intro">Suporte técnico<br/>para <em>impressoras.</em></h1>
          <p>Descreva o problema e receba uma orientação com referências ao manual do seu modelo.</p>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <Image src="/images/printassist-hero.webp" alt="" fill sizes="(max-width: 640px) 90vw, (max-width: 1184px) 40vw, 430px" preload />
        </div>
      </section>
      <div className="workspace">
        <section id="consulta" className="card consultation" aria-labelledby="consultation-title">
          <div className="panel-heading"><h2 id="consultation-title">Nova consulta</h2></div>
          <form onSubmit={submit}>
            <div className="field">
              <label htmlFor="model">Modelo da impressora</label>
              <select id="model" value={model} onChange={event => selectModel(event.target.value)} disabled={busy}>
                {sources.map(source => <option key={source.key}>{source.model}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="question">Qual é o problema?</label>
              <textarea id="question" placeholder="Descreva o sintoma, a mensagem de erro ou o procedimento que procura."
                value={question} onChange={event => {setQuestion(event.target.value); clearResult();}}
                onKeyDown={event => {if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {event.preventDefault(); if (canSubmit) event.currentTarget.form?.requestSubmit();}}}
                aria-describedby="question-privacy" required minLength={4} maxLength={800} rows={4} disabled={busy}/>
              <small id="question-privacy" className="field-note">Evite incluir dados pessoais ou sigilosos na consulta.</small>
            </div>
            <div className="form-footer">
              <label className="lab-toggle"><input type="checkbox" checked={laboratory} onChange={event => setLaboratory(event.target.checked)} disabled={busy}/> Mostrar laboratório RAG</label>
              <button className="submit" disabled={!canSubmit}>{busy ? "Consultando…" : "Consultar manuais"} <span aria-hidden="true">→</span></button>
            </div>
          </form>
          <div className="response-region" aria-live="polite">
            {busy && <div className="loading" role="status"><span className="spinner" aria-hidden="true"/> Buscando evidências no manual e preparando a resposta.</div>}
            {error && <p className="error" role="alert">{error}</p>}
            {result && <article className="result">
              <h3>{result.status === "respondida" ? "Orientação técnica" : "Limite da consulta"}</h3>
              <p>{result.answer}</p>
              {result.citations.length > 0 && <div className="references">
                <h4>Fontes da resposta</h4>
                <ol aria-label="Referências">{result.citations.map((source, index) =>
                  <li key={source.url + index}><a href={source.url} target="_blank" rel="noreferrer">
                    <span className="source-index" aria-hidden="true">{index + 1}</span>
                    <span>{source.title}<small>{source.page !== null ? "PDF, página " + source.page : "Manual on-line"}</small></span>
                    <span className="external" aria-hidden="true">↗</span>
                  </a></li>)}</ol>
              </div>}
            </article>}
            {result?.laboratory && <details className="lab">
              <summary>Laboratório RAG</summary>
              <p>{result.laboratory.model} · {result.laboratory.embedding} · até {result.laboratory.topK} trechos por busca.</p>
              <p>Limiar vetorial {result.laboratory.threshold.toLocaleString("pt-BR")} · {result.mode}</p>
              {result.laboratory.hits.length ? <ol>{result.laboratory.hits.map(hit =>
                <li key={hit.id}><a href={hit.url} target="_blank" rel="noreferrer">{hit.id}{hit.page !== null ? " · PDF, p. " + hit.page : " · Manual on-line"}</a>
                  <small>Similaridade {hit.similarity.toFixed(3)} · {hit.matches} termos · pontuação {hit.score.toFixed(3)}</small>
                </li>)}</ol> : <p>Esta consulta não retornou trechos candidatos.</p>}
            </details>}
          </div>
        </section>
        <aside className="side-panels" aria-label="Atalhos para a consulta">
          <section className="card" aria-labelledby="manual-title">
            <div className="panel-heading"><h2 id="manual-title">Manual do modelo</h2></div>
            <p className="selected-model">{selected.model}</p>
            <p className="subject">{selected.subject}</p>
            <a className="manual-link" href={selected.url} target="_blank" rel="noreferrer">Abrir manual oficial <span aria-hidden="true">↗</span></a>
          </section>
          {suggestions.length > 0 && <section className="card" aria-labelledby="examples">
            <div className="panel-heading"><h2 id="examples">Perguntas de exemplo</h2></div>
            <div className="examples">{suggestions.map(example => <button type="button" className="example" key={example.question} disabled={busy} onClick={() => {
              setQuestion(example.question);
              clearResult();
              document.getElementById("question")?.focus();
            }}><span>{example.question}</span><span aria-hidden="true">↗</span></button>)}</div>
          </section>}
        </aside>
      </div>
      <section id="fontes" className="sources" aria-labelledby="sources">
        <div className="section-heading"><h2 id="sources">Biblioteca técnica</h2></div>
        <ul>{sources.map(source => <li className="card" key={source.key}>
          <h3>{source.model}</h3><p>{source.subject}</p>
          <a href={source.url} target="_blank" rel="noreferrer">Abrir manual <span aria-hidden="true">↗</span></a>
        </li>)}</ul>
      </section>
    </main>
    <footer><div className="frame"><span>PrintAssist AI · Projeto acadêmico de Engenharia de Inteligência Artificial</span><a href="/apresentacao.html">Apresentação do projeto</a></div></footer>
  </>;
}
