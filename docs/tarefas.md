# Diário de bordo e continuidade

## 06/12/2026

- Git 2.56.0, Node.js 24.21.0, npm 11.19.0 e Python 3.14 encontrados. Docker, psql e Ollama não apareceram inicialmente no PATH. A conexão Supabase retornou uma lista vazia de projetos.
- Projeto Next.js com TypeScript iniciado. Dependências versionadas no lockfile.
- Guia didático local conferido. Aplicação individual, dez casos, meta de 80% e apresentação de até sete minutos foram usados como critérios.
- Quatro manuais oficiais recuperados. Seleção e contagem verificadas por extração. Interface e API implementadas com modo local gratuito e adaptadores para Ollama e Supabase.
- A tentativa de teste entre processos com restrições de rede falhou por EACCES/timeout. Servidor e cliente rodaram com acesso autorizado a localhost e a matriz registrou 10/10 na síntese revisada.

## Pendências

- Configurar um projeto Supabase dedicado e autorizado para ensaio de TLS, RLS e carga remota.
- Confirmar os termos das quatro fontes antes de distribuir as cópias ou carregar o corpus em serviço hospedado.
- Ampliar a revisão humana para perguntas inéditas de cada fabricante. A matriz acadêmica é uma primeira avaliação de dez casos.

## Retomada

1. Leia README.md e confira docs/resultados-local.json.
2. Reinstale as dependências a partir do lockfile e reconstrua a base local com o manifesto se necessário.
3. Repita a matriz de testes antes de atualizar o roteiro e compare os arquivos de resultado por modo.
4. O backup Git inclui código, documentação e evidências. Para restaurar, use `git clone backups/printassist-ai.bundle PrintAssist-AI-restaurado` e reconstrua o acervo. O bundle exclui dependências instaladas, manuais, corpus bruto e segredos.


## Validação da cópia no Desktop

- Instalação com npm ci e compilação de produção com TypeScript concluídas.
- Matriz HTTP local repetida na versão de produção. O teste adicional de M405 conferiu que os códigos de toner M404 não retornaram como compatíveis.
- Edge em 1440 px e 390 px. O formulário consultou Wi-Fi Direct, mostrou resposta, apontou para a página 26 e permaneceu sem transbordamento horizontal. As capturas estão em docs/evidencias.
- Apresentação HTML de 6min30s. A navegação pelos cinco slides foi conferida no Edge.
- Consultado npm audit para as dependências de produção. O registro retornou zero alertas nessa execução.
- O papel de acesso do Supabase foi exercitado no PostgreSQL local. A leitura, inserção e atualização funcionaram com o papel dedicado. A exclusão e o acesso por um papel sem concessão foram negados.
- A primeira rodada neural registrou 4/10, com recusas nos seis casos presentes. A saída completa foi preservada para comparação com a rodada após o ajuste de resposta estruturada.

## Fechamento

- Com citações estruturadas, a geração neural sozinha aprovou 5/10. A causa observada foi a recusa indevida ou a omissão de um passo.
- O texto gerado para procedimentos revisados ficou sujeito à verificação de termos e passos essenciais. A aplicação devolve a síntese conferida quando a geração fica incompleta.
- O teste complementar M405 detectou mistura de variantes no modo neural. A filtragem de compatibilidade passou a exigir cobertura específica antes da geração.
- Versão final com 10/10 no modo padrão e 10/10 com recuperação neural e revisão automática dos passos. O teste complementar HP M405 passou nos dois modos.

## Marco de continuidade

- Li integralmente o contexto fornecido e as 14 páginas do guia original. O contexto é o registro das hipóteses iniciais. Os commits preexistentes documentam o estado implementado.
- DEV10, DEV11 e DEV12 avançaram com a validação da página no manifesto, o isolamento de identificadores de modelo, a biblioteca e o laboratório RAG. A cobertura revisada agora inclui WPS no modelo Epson L3250/L3251.
- DEV14. Antes da alteração, a API recusava WPS e devolvia a orientação da G3010 para a G3110. Após a correção, a matriz voltou a 10/10 em ambos os modos e as cinco regressões adicionais passaram em cada modo. O formulário, a resposta, a citação e o laboratório foram exercitados no Edge a 1440 e 390 px.
- DEV16. A documentação registra a classificação dos casos, variantes, limiares, falhas controladas, origem dos recursos e pendências. Cobertura observada nesta rodada e resultados históricos têm arquivos separados.
- DEV01, DEV03 e DEV15. Git e PostgreSQL local estão disponíveis. Repositório remoto privado, Supabase hospedado e deploy dependem de autorização e configuração externa. O dashboard segue secundário conforme o contexto. A confirmação docente do formato individual permanece a cargo da atividade.
- Reprodução do marco. Rode `npm.cmd run build`, `npm.cmd run check` e a matriz HTTP com um arquivo de resultados próprio para cada modo. As evidências anteriores, as regressões e o diário seguem no bundle atualizado.

## Correção do formulário

- O campo agora oferece um exemplo por modelo, incluindo toner da HP M404 no Brasil. Editar a pergunta ou mudar o modelo limpa o resultado e o rastro anteriores.
- Edge confirmou a resposta da HP com a citação à página 50 e a limpeza de resultados ao editar o formulário. A matriz HTTP do modo padrão passou 10/10 e as cinco regressões passaram.

## Atolamento da Epson L3250/L3251

- Incluídas as páginas 180 a 183 do manual, com orientação revisada para atolamento e aviso de segurança. A frase exata da captura e uma variante passaram no modo padrão, com citação à página 180. A matriz acadêmica permaneceu em 10/10. Registro em docs/resultados-atolamento-epson.json.

## Geração dinâmica e integração Gemini

- O fluxo de consulta deixou de usar respostas cadastradas. A primeira avaliação do Qwen com trechos brutos obteve 5/10, com problemas de completude e mistura de regiões na pergunta HP. A execução histórica foi preservada separadamente.
- Gemini 3.1 Flash-Lite é o gerador padrão. EmbeddingGemma e pgvector executam localmente. A camada de resposta valida IDs de evidência e monta os links no servidor.
- Compilação, validação de tipos, contrato do provedor simulado e comportamento HTTP sem chave foram verificados. A matriz com Gemini real depende de uma chave válida no arquivo .env.local. Nenhum conteúdo real foi enviado na validação.

- Chave criada no projeto gratuito do Google AI Studio e salva em .env.local, ignorado pelo Git. A API real retornou HTTP 200 no teste sintético, e o fluxo completo EmbeddingGemma, pgvector e Gemini 3.1 Flash-Lite também passou com acervo isolado fictício. Nenhum trecho dos manuais foi enviado durante a validação. Evidência em docs/evidencias/gemini-fluxo-sintetico.json.

## Revisão de UI inspirada na InforPel

- Aplicados hierarquia de painéis, navegação clara, atalhos contextuais e estados de consulta. A paleta azul e clara permanece. A abertura ganhou botão de consulta e uma imagem original de impressora em WebP de aproximadamente 18 KB.
- Compilação e TypeScript aprovados. O Edge em 1440, 390 e 320 px verificou a imagem, a navegação sem transbordamento e os estados de consulta, fonte, laboratório RAG e erro com API simulada. Nenhum conteúdo foi enviado ao Gemini neste teste de front-end.

## Publicação acadêmica

- O cabeçalho voltou a oferecer somente o acesso à biblioteca e o controle de tema. A abertura usa uma rede original em perspectiva e gradientes OKLCH. O efeito acompanha o ponteiro e respeita a preferência de movimento reduzido.
- Produção publicada em https://printassist-ai.vercel.app. O perfil da Vercel usa 18 notas próprias, Gemini Embedding 001 e Gemini 3.1 Flash-Lite. O teste de produção registrou 10/10 e 7 regressões aprovadas.
- Código, relatório, matriz, diário de validação e apresentação reunidos para entrega no repositório privado do GitHub. A credencial, os manuais originais e o corpus local continuam ignorados.

## 08/12/2026 — Revisão documental

- Alinhada a descrição do modo de resposta ao código atual: geração com Gemini 3.1 Flash-Lite e, opcionalmente, Ollama com saída em JSON validada. Não há hashing nem síntese revisada no `lib/rag.ts` atual.
- Atualizados parâmetros da busca: top 5 e similaridade mínima de 0,46, com entrada por termo lexical ou similaridade.
- Acrescentada tabela de metadados das fontes (fabricante, idioma, páginas usadas, data do arquivo e licença a confirmar) em `docs/relatorio.md`.
- Registrado no relatório e na entrega que a versão publicada envia a pergunta e os trechos ao Gemini e não tem limite de uso por cliente.
- Marcadas como históricas as seções de hashing e síntese em `docs/matriz.md`. Os resultados não foram reexecutados.
- Sem alterações de código nesta revisão. Como as mudanças são só de documentação, `npm run check` e a matriz HTTP não foram rodados.
- Pendências que dependem de código e de nova execução de testes: a coluna `content` da tabela `chunks` recebe a lista de termos e não o texto (`lib/rag.ts`); o papel do app pode gravar no banco; a gravação ocorre a cada inicialização. Corrigir a coluna exige checar a busca com acentos antes de reexecutar a matriz.
- Pendências que dependem do usuário: confirmar com o docente o formato individual, confirmar licenças das fontes e ampliar o diário da IA mentora com interações reais.

## 08/12/2026 — Pendências técnicas

- Corrigida a coluna `content`: agora guarda o texto original. A lista de termos normalizados foi para `search_text`, e `search` é gerado a partir dela, então a busca não muda. Testado com PostgreSQL 16 e pgvector: 16 comparações (8 perguntas, com e sem vetor) com resultados e pontuações idênticos antes e depois.
- Migração `supabase/migrate-search-text.sql` para bases criadas no formato antigo. Testada em base com o formato antigo: buscas idênticas às da base nova.
- Papel da aplicação reduzido a leitura (`supabase/access.sql`). Testado: leitura permitida; INSERT, UPDATE e DELETE negados.
- A carga saiu da inicialização da aplicação. Novo script `scripts/load-supabase.mjs`, com papel de escrita separado (`DATABASE_LOAD_URL`). Testado: carga de 18 trechos, idempotente em duas execuções.
- Quando o Supabase não tem os 18 trechos, a API responde 503 e indica a carga (`IndexNotLoaded`). Testado nos três caminhos: PGlite, Supabase carregado com papel de leitura e Supabase vazio.
- TLS continua obrigatório (`verify-full`). `DATABASE_SSL=disable` existe só para testes locais.
- `npm run check` e `npm run build` passaram após as alterações.
- Não executada: a matriz HTTP completa. Ela exige `GEMINI_API_KEY` no processo do servidor, e a chave não está disponível neste ambiente. Os itens presentes (P01 a P06) dependem do Gemini.
- Pendências que continuam sendo do usuário: confirmar com o docente o formato individual, confirmar as licenças das fontes e ampliar o diário da IA mentora com interações reais.

## 09/12/2026 — Validação da matriz

- Matriz executada localmente com a chave do projeto, versão atual do código: 10/10, controles HTTP aprovados e 7 verificações complementares aprovadas. Resultado em `docs/resultados-revisao.json`, registrado em `docs/matriz.md`.
- Script `scripts/rodar-matriz.mjs` aceita chaves nos formatos `AIza...` e `AQ....`.
- Pendências que continuam com o usuário: confirmar o formato individual com o docente, confirmar as licenças das fontes e completar o diário da IA mentora com as interações reais.

## 09/12/2026 — Formato do projeto

- O autor informou que o projeto é individual. Atualizados `docs/entrega.md` e `docs/relatorio.md`. Esta informação veio do autor, não de confirmação formal do docente.

## 09/12/2026 — Levantamento de licenças das fontes

- Nenhum dos quatro manuais tem licença aberta. HP, Brother, Epson e Canon reservam os direitos e restringem reprodução e redistribuição. Registrado em `docs/relatorio.md`. Não é parecer jurídico, e a leitura veio de páginas de termos e avisos, não dos PDFs inteiros.
- Pendência: discutir com o docente a exibição de trechos de procedimentos nas respostas e nos arquivos `docs/resultados-*.json`.

## 09/12/2026 — Publicação e validação em produção

- Chave do Gemini atualizada na Vercel (ambiente Production, tipo Secret) e publicação de produção com o código do branch.
- Consulta real em produção respondida com citação à página 26 da Epson (Wi-Fi Direct).
- Matriz executada contra `https://printassist-ai.vercel.app`: 10/10. Resultado em `docs/resultados-vercel-revisao.json`.
- Capturas em `docs/evidencias/producao-inicio-desktop.png`, `producao-inicio-mobile.png` e `producao-resposta-wifi-direct.png`.

## 09/12/2026 — Liberação docente

- O autor informou que o docente liberou o formato individual e a exibição de trechos curtos dos manuais nas respostas. Registrado em `docs/entrega.md` e `docs/relatorio.md`, como informação do autor, sem documento formal anexado.
