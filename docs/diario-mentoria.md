# Diário de validação com IA mentora

Sessão de desenvolvimento em 06/12/2026. As perguntas abaixo organizaram a revisão do projeto nesta sessão. As recomendações e evidências são registradas como síntese da revisão, sem atribuir uma validação independente ou institucional.

| Pergunta à mentoria | Avaliação da IA | Decisão | Alteração realizada | Evidência |
| --- | --- | --- | --- | --- |
| Por que usar RAG em suporte técnico a impressoras? | Botões, códigos e cartuchos variam por modelo. O usuário precisa conferir a orientação no manual. | Exigir modelo e referência. | Interface com seleção de família e citação clicável. | Testes P01 a P06. |
| A base cobre quatro fabricantes e o mínimo acadêmico? | É necessário contar páginas efetivamente extraídas e evitar incluir capa e sumário. A origem oficial não equivale a licença aberta. | Usar seções operacionais e guardar cópias apenas localmente. | Manifesto com URLs, faixas, páginas usadas e hashes. | Corpus de 71 trechos, 42 páginas PDF e uma seção HTML. |
| Como reduzir colisões e respostas de outro modelo? | Vetores por hashing podem aproximar palavras irrelevantes. Exigir confirmação textual e restringir o modelo reduz o erro. | Combinar palavras e cosseno, com limiar e filtro de modelo. | Busca ponderada, filtro por modelo e checagem de tópicos. | Matriz local passou em casos presentes e ausentes. |
| Como conferir fidelidade e citações? | O resultado precisa citar a posição real do PDF. Um teste de palavras-chave sozinho não comprova fidelidade integral. | Conferir seis referências diretamente no material extraído. | Verificação do link e da página, além dos fatos esperados. | Respostas reais e critérios em resultados-local.json. |
| Como tratar credenciais e instruções maliciosas? | Manter a conexão no servidor e vincular citações ao manifesto. O caso adversarial é um teste pontual. | Credenciais por ambiente, limite de entrada e recusa de pedidos explícitos de exposição. | Segredos ignorados pelo Git, URLs internas, teste F02 e testes HTTP 400/413. | Resultado JSON e regras de AGENTS.md. |


## Consulta executada no Ollama local

O [registro bruto de mentoria](evidencia-ia-mentora.json) contém o prompt enviado, o modelo, o horário e a resposta obtida. Foram usadas apenas métricas e características técnicas do projeto.

A decisão registrada foi limitar a conclusão à matriz executada, identificar a origem de cada resposta e manter a revisão de perguntas inéditas como pendência. O relatório compara as quatro rodadas neurais e a matriz final documenta o teste fora da contagem principal sobre a variante M405.
A primeira consulta trouxe sugestões genéricas e terminou incompleta. A segunda usou os limites observados na matriz e ficou no mesmo arquivo de evidência. O projeto mantém a validação remota e a avaliação com perguntas inéditas como pendências.

As duas respostas da mentora chegaram truncadas e foram preservadas como evidência. A segunda afirmou que a matriz não verifica fonte e fatos. Essa avaliação foi rejeitada, pois o script confere domínio, página e termos esperados. A revisão humana de cada afirmação e o teste com perguntas inéditas permanecem necessários.

## Continuidade da validação

A recomendação anterior de avaliar perguntas além da amostra foi aplicada a cinco consultas adicionais. A investigação encontrou uma lacuna de recuperação em WPS e um erro de isolamento na Canon. A alteração foi incorporar uma síntese conferida na página 27 da Epson e validar o identificador citado na pergunta antes de recuperar evidências. Os dois modos passaram as cinco regressões e preservaram o resultado da matriz original. As respostas das consultas anteriores à IA mentora continuam registradas separadamente. Este marco registra uma decisão técnica do desenvolvimento, sem atribuir aprovação ao usuário ou ao docente. [Resultados e evidências](matriz.md).

## Sessão de 08 a 09/12/2026 (registro da IA que conduziu a revisão)

As entradas abaixo foram escritas pela própria IA que conduziu esta revisão, com base na conversa. Os pedidos são resumos. As decisões são as do autor, como registradas na conversa. Commits e arquivos citados podem ser conferidos no histórico do repositório.

| Pergunta à mentoria | Avaliação da IA | Decisão | Alteração realizada | Evidência |
| --- | --- | --- | --- | --- |
| Analisar o repositório do projeto no GitHub | O repositório não estava acessível na sessão. Foi preciso informar o nome correto (JeanGust4/printassist-ai). | Informar a URL correta. | Nenhuma no código. | Tentativas de acesso registradas na conversa. |
| Analisar o código do PrintAssist AI | Encontrados: coluna `content` gravando a lista de termos, papel do banco com permissão de escrita, carga do índice a cada inicialização e ausência de limite de uso na API. | Pedir primeiro a correção da documentação e depois as correções técnicas. | Documentação alinhada ao código, commit `be9ed1a`. | `docs/relatorio.md`, `docs/tarefas.md`. |
| Comparar o projeto com o guia didático | A matriz de 10 casos segue a proporção do guia (6 presentes, 2 ausentes, 2 adversariais). Faltavam licenças, metadados e alinhamento da documentação. | Corrigir a documentação e registrar as pendências. | Metadados das fontes e seções revisadas. | `docs/relatorio.md`. |
| Resolver as pendências técnicas | A correção da coluna foi testada contra PostgreSQL 16 com pgvector. As buscas ficaram idênticas e o papel da aplicação ficou somente leitura. | Aplicar a correção, a migração e a carga separada. | Commit `88dbfbb`. | `docs/tarefas.md`, `supabase/migrate-search-text.sql`, `scripts/load-supabase.mjs`. |
| Rodar a matriz com a chave do Gemini no computador do autor | A colagem da chave no prompt oculto não chegou ao script. O formato das chaves do painel era `AQ.`, não só `AIza`. | Criar um script que pede a chave e roda a matriz. Revogar a chave que apareceu no chat. | Commits `f284c7b`, `fe3c686`, `175adf7`. | `scripts/rodar-matriz.mjs`, `docs/resultados-revisao.json` (10/10). |
| Publicar na Vercel e tirar capturas | A produção respondia 503 porque a variável da chave estava vazia. | Recriar a variável com o valor vindo de arquivo temporário e publicar de novo. | Deploy de produção a partir do branch, sem mudança de código. | `docs/resultados-vercel-revisao.json` (10/10), `docs/evidencias/producao-*.png`. |
| Registrar a validação e as pendências | A matriz em produção confirma a versão publicada. Permanecem pendências que dependem do autor: licenças e trechos literais. | Registrar a validação e o formato individual informado pelo autor. | Commits `719da96`, `9f6bf1a`, `76eb3b5`, `5d9509c`. | `docs/matriz.md`, `docs/entrega.md`, `docs/relatorio.md`. |
