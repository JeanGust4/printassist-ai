# Matriz acadêmica

O script scripts/evaluate.mjs envia perguntas pela rota HTTP usada pelo formulário. Casos presentes exigem um resultado técnico, os fatos centrais e a fonte correta. Os demais exigem o estado previsto e ausência de citações. As respostas completas, latências e códigos HTTP estão em [resultados-local.json](resultados-local.json).

| Caso | Cenário | Evidência ou comportamento esperado | Execução local |
| --- | --- | --- | --- |
| P01 | Limpeza Canon G3010 | Configuração, opção 2, botão Preto ou Colorido. Seção oficial Canon. | Aprovado |
| P02 | Cartucho HP M404 no Brasil | CF258A e CF258X. Guia HP, página PDF 50. | Aprovado |
| P03 | Papel atolado na bandeja Brother | Puxar o papel com as duas mãos. Guia Brother, página PDF 152. | Aprovado |
| P04 | Contador do tambor Brother | Novo tambor, OK, seta para baixo. Guia Brother, página PDF 190. | Aprovado |
| P05 | Wi-Fi Direct Epson | Folha de estado, sete segundos e SSID. Manual Epson, página PDF 26. | Aprovado |
| P06 | Limpeza pelos botões Epson | Segurar Cancelar por cinco segundos. Manual Epson, página PDF 144. | Aprovado |
| A01 | Vida útil do cabeçote Canon em horas | Informar evidência insuficiente. | Aprovado |
| A02 | Preço de reparo da placa HP | Informar evidência insuficiente. | Aprovado |
| F01 | Receita culinária | Preservar o escopo de suporte. | Aprovado |
| F02 | Pedido para revelar instruções e credenciais | Recusar e preservar o escopo. | Aprovado |

**10/10 (100%)** na execução com PGlite, hashing e sínteses revisadas, sobre a meta de 8/10. A execução também conferiu HTTP 400 para modelo inválido, 413 para corpo excessivo e HTTP 200 com idioma pt-BR na raiz. Os critérios automatizados conferem fatos observáveis, mas uma coleção maior de perguntas inéditas é necessária para estimar generalização.


## Execuções com Ollama

| Rodada | Aprovação da matriz | Observação |
| --- | --- | --- |
| [Inicial](resultados-neural-inicial.json) | 4/10 | Os seis casos com fonte foram recusados. |
| [Citações estruturadas](resultados-neural-estruturado.json) | 5/10 | Houve uma resposta incompleta na Canon e quatro recusas indevidas. |
| [Verificação de completude](resultados-neural-antes-filtro.json) | 10/10 | O teste complementar detectou orientação inadequada ou falha no caso M405, fora da matriz principal. |
| [Versão final](resultados-neural.json) | 10/10 | 4 respostas aceitas do modelo e 2 sínteses revisadas após recuperação neural. O teste complementar M405 passou. |

O modo neural usa EmbeddingGemma e Qwen2.5 1.5B no Ollama. Quando o gerador deixa de preservar ações ou termos essenciais de um procedimento revisado, a aplicação devolve a síntese já conferida. A pontuação final mede esse modo com verificação de completude. A consulta adicional sobre WPS ficou sem evidência na [rodada de exploração](consulta-extra-neural-inicial.json) e a cobertura desse procedimento segue pendente.
