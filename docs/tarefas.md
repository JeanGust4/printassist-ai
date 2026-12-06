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
