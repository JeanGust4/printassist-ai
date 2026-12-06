# PrintAssist AI

Assistente acadêmico individual para consultar procedimentos de impressoras HP, Canon, Brother e Epson. O aplicativo responde em português brasileiro, mostra a fonte de cada orientação e sinaliza quando a base não sustenta uma resposta.

## Executar no Windows

Pré-requisitos da execução validada: Node.js 24, npm 11 e Python 3.14. Execute no PowerShell, a partir da raiz do projeto.

```powershell
npm.cmd ci
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\scripts\fetch-manuals.ps1
.\.venv\Scripts\python.exe scripts\ingest.py
.\scripts\start-ollama.ps1
npm.cmd run dev
```

Abra [PrintAssist AI em localhost](http://127.0.0.1:3000). Se os quatro arquivos originais já estiverem em data/manuals, o download pode ser pulado. Se data/corpus.local.json já existir e os documentos não mudaram, use o índice de entrada existente. As cópias foram mantidas em diretório local ignorado pelo Git.

Em outro terminal, rode `npm.cmd run check` e `npm.cmd test`. A matriz grava docs/resultados-local.json. Para outra porta ou outro modo, passe a URL e o caminho de saída, por exemplo `npm.cmd test -- http://127.0.0.1:3001 docs/resultados-neural.json`.

## Busca e geração local

O aplicativo recupera trechos do manual do modelo selecionado com pesquisa lexical em PostgreSQL e similaridade em pgvector. O EmbeddingGemma gera vetores de 384 dimensões. O Gemini 3.1 Flash-Lite recebe a pergunta e até cinco trechos recuperados e redige a resposta com referências. O servidor valida os identificadores e monta os links pelo manifesto.

### Ativar o Gemini

Crie uma chave no [Google AI Studio](https://aistudio.google.com/apikey) em um projeto sem faturamento para usar a cota gratuita. Copie `.env.example` para `.env.local`, preencha `GEMINI_API_KEY` e reinicie o servidor Next.js. O Ollama continua necessário para gerar os embeddings locais. Para manter todo o processamento local, é possível selecionar `RAG_GENERATOR=ollama`.

No modo Gemini, a pergunta e os trechos recuperados são enviados à API do Google. Use somente conteúdo cujo processamento externo você tem direito de autorizar. A modalidade gratuita pode usar entradas e saídas para melhorar os serviços. Consulte os [termos da API Gemini](https://aistudio.google.com/docs/terms) antes de enviar conteúdo real. A chave fica apenas no servidor.

## Supabase

Para um projeto dedicado e autorizado, execute supabase/schema.sql e supabase/access.sql pelo editor SQL e configure DATABASE_URL em .env.local com a conexão PostgreSQL do projeto, usando o pooler se a rede exigir IPv4. A aplicação usa TLS com verificação do servidor. Mantenha o esquema printassist fora dos esquemas expostos da Data API. Crie um login de banco dedicado, conceda-lhe o papel printassist_app e use a credencial desse login. O papel pode ler e inserir ou atualizar os trechos, com RLS habilitada. A aplicação materializa no banco os termos normalizados e os vetores dos documentos. Antes de usar um banco hospedado, confirme que os termos de uso de cada fonte permitem essa forma de processamento.

## Documentação

- [Relatório técnico e fontes](docs/relatorio.md)
- [Inventário auditável do acervo](docs/acervo-validado.json)
- [Matriz e resultados](docs/matriz.md)
- [Saída da matriz executada](docs/resultados-local.json)
- [Diário de validação com IA mentora](docs/diario-mentoria.md)
- [Diário de bordo e continuidade](docs/tarefas.md)
- [Apresentação e roteiro de demonstração](docs/apresentacao.html)

## Continuidade do MVP

A biblioteca técnica mostra os assuntos de cada manual. Para conferir a recuperação, marque **Mostrar laboratório RAG** antes de consultar e expanda o painel. Ele exibe o modelo, o limiar vetorial, o limite por busca, os identificadores dos trechos candidatos, as pontuações e os links oficiais. O painel mostra resultados de recuperação e o modo de resposta da consulta.

Execute `npm.cmd test -- http://127.0.0.1:3000 docs/resultados-continuacao-local.json` para repetir a matriz acadêmica e as cinco regressões do marco de continuidade. Use outro arquivo para a execução neural. Os resultados históricos permanecem em docs.

A configuração hospedada permanece pendente de projeto autorizado e de confirmação dos direitos das fontes. Os manuais, o texto extraído, os modelos portáteis e as credenciais ficam fora do backup Git.
