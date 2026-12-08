# PrintAssist AI

Projeto individual de Engenharia de Inteligência Artificial. Desenvolvi o PrintAssist AI para apoiar usuários e técnicos na consulta de procedimentos de impressoras. A aplicação recupera evidências por modelo e usa o Gemini para redigir uma orientação com referência ao manual.

- Aplicação: [printassist-ai.vercel.app](https://printassist-ai.vercel.app)
- [Apresentação](https://printassist-ai.vercel.app/apresentacao.html)
- [Relatório de entrega](docs/entrega.md)
- [Matriz de avaliação](docs/matriz.md)
- [Diário de validação com IA mentora](docs/diario-mentoria.md)

## Funcionamento

A interface aceita uma pergunta livre. O servidor restringe a busca ao modelo selecionado, combina similaridade de vetores e termos em PostgreSQL com pgvector e envia ao Gemini apenas os trechos recuperados. A resposta vem com citações validadas. O laboratório RAG mostra as pontuações e os metadados dos trechos.

A pesquisa local usa EmbeddingGemma e um corpus reconstruído a partir dos manuais. Na Vercel, o índice é criado a partir de 18 notas técnicas originais com referências exatas. Os vetores das notas são pré-calculados, e a consulta usa o mesmo modelo, Gemini Embedding 001. O Gemini 3.1 Flash-Lite gera a resposta nos dois ambientes. Os PDFs, o texto extraído, a credencial e os backups locais ficam fora dos arquivos publicados.

## Executar localmente

Pré-requisitos usados na validação: Node.js 24, npm e Python.

```powershell
npm.cmd ci
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\scripts\fetch-manuals.ps1
.\.venv\Scripts\python.exe scripts\ingest.py
.\scripts\start-ollama.ps1
npm.cmd run dev
```

Crie `.env.local` a partir de `.env.example` e configure `GEMINI_API_KEY` somente no servidor. O script do Ollama espera o runtime portátil em `runtime/ollama`. Em outra máquina, inicie o Ollama em localhost e instale EmbeddingGemma. Para reprodução do perfil de produção, rode com `RAG_CORPUS=hosted`. O perfil hospedado não precisa do Ollama.

## Supabase (opcional)

1. Como proprietário do banco, aplique `supabase/schema.sql` e depois `supabase/access.sql`. Em bases criadas antes da coluna `search_text`, aplique `supabase/migrate-search-text.sql` no lugar do schema.
2. Crie dois logins: um para `DATABASE_URL` (papel `printassist_app`, somente leitura) e outro para `DATABASE_LOAD_URL` (escrita, usado só na carga).
3. Carregue o índice com `DATABASE_LOAD_URL=... node scripts/load-supabase.mjs` (vetores hospedados) ou acrescente `--local` (vetores do Ollama).
4. Com `DATABASE_URL` definida, a aplicação lê o índice. Se ele não estiver carregado, a API responde 503 e indica a carga.

## Verificação

Forma mais simples, na pasta do projeto: `node scripts/rodar-matriz.mjs`. O script pede a chave do Gemini no terminal, sem exibi-la, grava `.env.local`, sobe o servidor, roda a matriz e encerra o servidor. O resultado vai para `docs/resultados-revisao.json`.

Os comandos separados estão abaixo.

```powershell
npm.cmd run build
npm.cmd run check
node scripts/test-gemini.mjs
npm.cmd test -- https://printassist-ai.vercel.app docs/resultados-vercel.json
```

A aplicação é acadêmica e possui cobertura limitada aos documentos indexados. Evite incluir dados pessoais ou sigilosos nas perguntas. O uso do Gemini segue os [termos do serviço](https://aistudio.google.com/docs/terms).
