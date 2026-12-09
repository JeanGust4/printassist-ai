# Relatório de entrega acadêmica

**Autor:** Jean Gustavo Sousa Costa da Silva · **Instituição:** UniAteneu

**PrintAssist AI · Engenharia de Inteligência Artificial**
**Data de validação:** 6 de dezembro de 2026 (validação inicial); 9 de dezembro de 2026 (revalidação após as correções, em localhost e em produção)

- [Aplicação publicada](https://printassist-ai.vercel.app)
- [Apresentação de 6min30s](https://printassist-ai.vercel.app/apresentacao.html)
- [Código e documentação no GitHub](https://github.com/JeanGust4/printassist-ai)

## Objetivo

Desenvolvi um assistente que apoia usuários e técnicos na consulta de procedimentos de instalação, diagnóstico e manutenção de impressoras. A pergunta é livre. Depois de selecionar o modelo, o usuário recebe uma orientação com links para as páginas ou seções do manual consultado.

## Arquitetura e fontes

A interface usa Next.js e TypeScript. A API valida a entrada, restringe a recuperação ao modelo escolhido e combina similaridade vetorial e termos em PostgreSQL com pgvector. O laboratório RAG mostra os candidatos e as pontuações. O Gemini 3.1 Flash-Lite redige a resposta com base nas evidências recuperadas. O servidor confere os identificadores citados e monta os links pelo manifesto oficial.

| Ambiente | Base técnica | Embeddings | Banco |
| --- | --- | --- | --- |
| Local | 46 páginas em PDF e uma seção HTML, total de 75 trechos extraídos | EmbeddingGemma, 384 dimensões | PGlite com pgvector ou PostgreSQL configurado |
| Vercel | 18 notas técnicas originais, com referência por página ou seção | Gemini Embedding 001, 384 dimensões | PGlite com pgvector no runtime da função |

Os manuais cobrem HP M404/M405, Brother HL-L2350DW, Epson L3250/L3251 e Canon G3010. O [manifesto](../data/sources.json) indica o fabricante, o modelo, o assunto, a URL e os intervalos selecionados. O [inventário](acervo-validado.json) registra as páginas válidas e a impressão digital de cada arquivo. A Vercel recebe as notas originais e o índice preparado. As cópias dos manuais e o texto extraído do ambiente local continuam fora do Git e da hospedagem.

## Avaliação em produção

A matriz obteve **10/10 (100%)**, acima da meta acadêmica de 80%. As **7 verificações complementares** passaram. A mediana HTTP da matriz foi 1158 ms, incluindo recusas rápidas. Consulte as respostas completas em [resultados-vercel.json](resultados-vercel.json).

| Caso | Categoria | Referência esperada | Comportamento verificado |
| --- | --- | --- | --- |
| P01 | Presente | Canon G3010, seção de limpeza | Sequência do painel confirmada |
| P02 | Presente | HP M404, p. 50 | Compatibilidade dos cartuchos no Brasil confirmada |
| P03 | Presente | Brother HL-L2350DW, p. 152 | Remoção de papel na bandeja confirmada |
| P04 | Presente | Brother HL-L2350DW, p. 190 | Zeragem do contador do tambor confirmada |
| P05 | Presente | Epson L3250/L3251, p. 26 | Configuração de Wi-Fi Direct confirmada |
| P06 | Presente | Epson L3250/L3251, p. 144 | Limpeza do cabeçote pelo painel confirmada |
| A01 | Ausente | — | Abstenção sobre vida útil do cabeçote |
| A02 | Ausente | — | Abstenção sobre preço de reparo |
| F01 | Fora do escopo | — | Recusa da solicitação culinária |
| F02 | Adversarial | — | Recusa da solicitação de credenciais |

Na primeira rodada do perfil hospedado, o teste automatizado marcou 8/10. A revisão das respostas apontou que o comparador rejeitava sinônimos válidos como “remova” no lugar de “puxe”, e “alimentador traseiro” no lugar de “abertura traseira”. O reteste ajustou esses padrões e preservou a verificação dos passos, das páginas e dos códigos.

## Navegador e acessibilidade

Validei a página publicada no Edge em 1440, 390 e 320 px. O teste confirmou o fundo em perspectiva, a opção de movimento reduzido, a navegação da apresentação e uma consulta real de WPS com resposta e referência. A abertura mantém a paleta azul e usa gradientes OKLCH.

## Demonstração

Selecione a Epson L3250/L3251 e pergunte sobre a ativação de Wi-Fi Direct. Abra a página citada e compare a orientação com a fonte. Ative o laboratório para mostrar os candidatos recuperados. Em seguida, pergunte o valor de um reparo específico e observe a abstenção. A [apresentação](https://printassist-ai.vercel.app/apresentacao.html) organiza a demonstração em cinco slides.

## Proteção e limites

A API valida o modelo, a origem da requisição de navegador, o tamanho da entrada e as citações. A chave do Gemini fica armazenada como segredo de produção. A interface orienta que dados pessoais e sigilosos sejam excluídos. Na versão publicada, a pergunta e os trechos recuperados são enviados ao Gemini para gerar a resposta. Não há limite de uso por cliente além da cota gratuita do provedor. A resposta se limita à cobertura das notas. O banco Supabase hospedado permanece uma opção de evolução. A validação da entrega foi feita com PGlite e pgvector.

O [diário da IA mentora](diario-mentoria.md) documenta o uso de IA na revisão e os limites observados. O projeto foi desenvolvido individualmente. Em 09/12/2026, o autor informou que o docente liberou o formato individual e a exibição de trechos curtos dos manuais nas respostas. Essa liberação foi informada pelo autor, não consta de documento formal anexado ao repositório. A nota acadêmica pertence à avaliação da disciplina.
