# Arquitetura e decisões históricas

O [relatório de entrega](entrega.md) descreve o perfil atual publicado na Vercel, a arquitetura de produção e a matriz executada. Os registros abaixo documentam as decisões locais anteriores.

O suporte é voltado a usuários e técnicos iniciantes que precisam identificar um procedimento por modelo da impressora e verificar a instrução antes de executá-la. A resposta cita diretamente a posição no manual, especialmente para operações com botões, consumíveis e papel.

| Etapa | Decisão |
| --- | --- |
| Entrada | Seleção explícita do modelo. A API também verifica modelos mencionados na pergunta e limita o corpo a 4 KiB e o texto a 800 caracteres. |
| Extração | pypdf para texto dos PDFs. HTMLParser para a seção Canon. As páginas úteis selecionadas têm ao menos 24 palavras antes do chunking. |
| Chunking | Até 150 palavras por trecho, com 30 de sobreposição dentro da página. Título, modelo, URL e página PDF são preservados. |
| Busca | PostgreSQL full-text com configuração simple sobre texto normalizado e pgvector com similaridade cosseno. Filtro exato por modelo. Pontuação = 0,65 × similaridade + 0,35 × fração de termos encontrados. |
| Parâmetros | Top 5 por consulta. Similaridade mínima de 0,25 no modo hashing e 0,55 no neural como rota alternativa à presença lexical. O modo revisado exige ao menos duas coincidências lexicais e termos do procedimento. |
| Resposta | Síntese revisada no modo padrão. O modo Ollama pode usar trechos extraídos e devolve JSON com o texto e números de evidência. O servidor rejeita IDs inválidos e resolve as fontes por metadados internos. |
| Banco | PGlite local em memória. Adaptador de conexão direta para PostgreSQL no Supabase. Esquema dedicado, RLS, revogação dos acessos públicos e parâmetros vinculados. |
| Custo e dados | Sem dependência de serviços pagos. Perguntas não são gravadas pela aplicação. A execução validada usa localhost e o próprio computador. |

## Fontes

O corpus contém **46 páginas úteis em PDF e uma seção HTML**, em **75 trechos extraídos**. A numeração no aplicativo corresponde à posição no leitor de PDF. O manifesto registra os intervalos selecionados e o inventário registra páginas efetivamente extraídas e o hash SHA-256. As fontes foram publicadas para consulta nos canais dos fabricantes. O projeto mantém os textos brutos e os manuais fora do versionamento. Licenças de redistribuição ou de processamento em serviço hospedado ainda precisam de confirmação.

| Fabricante | Fonte | Cobertura selecionada |
| --- | --- | --- |
| HP | [Guia LaserJet Pro M304/M305, M404/M405](https://h10032.www1.hp.com/ctg/Manual/c06177619.pdf) | 12 páginas em português sobre toner e atolamentos |
| Canon | [Manual G3010, limpeza da cabeça](https://ij.manual.canon/ij/webmanual/Manual/All/G3010%20series/PT/UG/ug_m_01_04_c.html) | Uma seção em português |
| Brother | [Guia HL-L2350DW](https://support.brother.com/g/b/files/dlf/doc100810/cv_hll2310d_use_oug_c.pdf) | 13 páginas em inglês sobre atolamentos e suprimentos |
| Epson | [Manual L3250/L3251](https://files.support.epson.com/docid/cpd6/cpd60187.pdf) | 21 páginas em português sobre Wi-Fi, cabeçote e atolamentos |

## Limites

A API é destinada a uso local. A cobertura revisada é menor que o corpus extraído. Hashing de palavras mede proximidade lexical, com limitação em paráfrases. A verificação de IDs de citações garante que as referências existem no contexto, mas a fidelidade de uma frase livre ainda depende de conferência humana. A matriz é pequena e mede estes casos específicos. A HTML da Canon é uma seção, não uma página PDF. A confirmação administrativa do formato individual depende da atividade acadêmica.


Os metadados dos PDFs indicam HP PTWW criado em 2019-05-16, Brother criado em 2021-02-01 e Epson L3250/L3251 criado em 2021-12-20. São datas de criação de arquivo. A seção HTML da Canon foi consultada em 06/12/2026.

No modo com Ollama, procedimentos revisados têm uma verificação de termos e passos que decide se a redação do modelo pode ser exibida. Os resultados registram quando a resposta provém da síntese revisada. A base Supabase deve ser dedicada a um perfil de embeddings por vez.

## Continuidade e limites de uso

O laboratório optativo mostra os candidatos de cada busca realizada na consulta. O servidor calcula similaridade, coincidências lexicais e pontuação híbrida. O rastro expõe identificadores e metadados de referência, sem incluir o texto bruto dos trechos. A biblioteca agrupa as fontes do manifesto por modelo e assunto. A API verifica os identificadores reconhecíveis informados na pergunta contra o modelo selecionado e recompõe as referências dos trechos extraídos a partir da fonte e da página autorizada no manifesto.

As hipóteses iniciais de distância, tamanho de trecho e SDK deram lugar à configuração executada descrita acima. O uso do Ollama local manteve a avaliação independente de provedores pagos. A leitura das cópias locais identificou reserva de direitos na página PDF 1 da Brother e um aviso sobre reprodução e armazenamento na página PDF 230 da Epson. O acesso público a esses manuais foi confirmado na etapa inicial. A autorização formal para compartilhar ou hospedar os textos continua pendente.
