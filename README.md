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
npm.cmd run dev
```

Abra [PrintAssist AI em localhost](http://127.0.0.1:3000). Se os quatro arquivos originais já estiverem em data/manuals, o download pode ser pulado. Se data/corpus.local.json já existir e os documentos não mudaram, use o índice de entrada existente. As cópias foram mantidas em diretório local ignorado pelo Git.

Em outro terminal, rode `npm.cmd run check` e `npm.cmd test`. A matriz grava docs/resultados-local.json. Para outra porta ou outro modo, passe a URL e o caminho de saída, por exemplo `npm.cmd test -- http://127.0.0.1:3001 docs/resultados-neural.json`.

## Modos de execução

O modo padrão usa PostgreSQL em memória com PGlite e pgvector. A busca combina o índice textual e a similaridade cosseno dos vetores esparsos projetados em 384 dimensões por hashing. A resposta usa sínteses em português revisadas contra os manuais. A cobertura deste modo está descrita em data/evidence.json.

Para comparar com um modelo local, rode .\scripts\start-ollama.ps1 a partir da raiz se o runtime portátil estiver na pasta runtime/ollama. Alternativamente, inicie o Ollama em 127.0.0.1:11434 com `OLLAMA_NO_CLOUD=1`, baixe `embeddinggemma` e `qwen2.5:1.5b` e copie .env.example para .env.local. Preencha `OLLAMA_EMBED_MODEL=embeddinggemma` e `OLLAMA_CHAT_MODEL=qwen2.5:1.5b`. Ao reiniciar a aplicação, ela reindexa o corpus e usa o modelo local para produzir texto com citações. A avaliação desse modo é independente da síntese revisada.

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
