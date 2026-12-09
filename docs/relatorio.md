# Arquitetura e decisões históricas

**Autor:** Jean Gustavo Sousa Costa da Silva · **Instituição:** UniAteneu

O [relatório de entrega](entrega.md) descreve o perfil atual publicado na Vercel, a arquitetura de produção e a matriz executada. Os registros abaixo documentam as decisões locais anteriores.

O suporte é voltado a usuários e técnicos iniciantes que precisam identificar um procedimento por modelo da impressora e verificar a instrução antes de executá-la. A resposta cita diretamente a posição no manual, especialmente para operações com botões, consumíveis e papel. A decisão apoiada é se o usuário deve executar um procedimento, e a página citada permite conferir a instrução antes de agir.

| Etapa | Decisão |
| --- | --- |
| Entrada | Seleção explícita do modelo. A API também verifica modelos mencionados na pergunta e limita o corpo a 4 KiB e o texto a 800 caracteres. |
| Extração | pypdf para texto dos PDFs. HTMLParser para a seção Canon. As páginas úteis selecionadas têm ao menos 24 palavras antes do chunking. |
| Chunking | Até 150 palavras por trecho, com 30 de sobreposição dentro da página. Título, modelo, URL e página PDF são preservados. |
| Busca | PostgreSQL full-text com configuração simple sobre texto normalizado e pgvector com similaridade cosseno. Filtro exato por modelo. Pontuação = 0,65 × similaridade + 0,35 × fração de termos encontrados. |
| Parâmetros | Top 5 trechos por consulta. Um trecho entra no contexto se contiver ao menos um termo da pergunta ou se a similaridade cosseno for de pelo menos 0,46. A busca considera somente trechos do modelo selecionado. Os embeddings têm 384 dimensões. |
| Resposta | O Gemini 3.1 Flash-Lite redige a orientação. O Ollama com Qwen2.5 1.5B pode gerar a resposta localmente, se `RAG_GENERATOR=ollama`. Nos dois casos a saída é JSON com texto e números de fonte. O servidor descarta respostas vazias, fora do formato ou com números inválidos, e nesses casos informa ausência de evidência. As URLs vêm do manifesto, não do modelo. |
| Banco | PGlite local em memória. Adaptador de conexão direta para PostgreSQL no Supabase. Esquema dedicado, RLS, revogação dos acessos públicos e parâmetros vinculados. A aplicação lê com papel somente leitura. A carga usa outro papel, pelo script `scripts/load-supabase.mjs`. A coluna `content` guarda o texto original, e `search_text` guarda os termos normalizados usados pela busca. |
| Custo e dados | A versão publicada usa a cota gratuita do Gemini. Na geração, a pergunta e os trechos recuperados são enviados ao Gemini. A aplicação não grava as perguntas. A versão local usa EmbeddingGemma via Ollama, sem serviço pago. |

## Fontes

O corpus contém **46 páginas úteis em PDF e uma seção HTML**, em **75 trechos extraídos**. A numeração no aplicativo corresponde à posição no leitor de PDF. O manifesto registra os intervalos selecionados e o inventário registra páginas efetivamente extraídas e o hash SHA-256. As fontes foram publicadas para consulta nos canais dos fabricantes. O projeto mantém os textos brutos e os manuais fora do versionamento. Licenças de redistribuição ou de processamento em serviço hospedado ainda precisam de confirmação.

| Fabricante | Fonte | Cobertura selecionada |
| --- | --- | --- |
| HP | [Guia LaserJet Pro M304/M305, M404/M405](https://h10032.www1.hp.com/ctg/Manual/c06177619.pdf) | 12 páginas em português sobre toner e atolamentos |
| Canon | [Manual G3010, limpeza da cabeça](https://ij.manual.canon/ij/webmanual/Manual/All/G3010%20series/PT/UG/ug_m_01_04_c.html) | Uma seção em português |
| Brother | [Guia HL-L2350DW](https://support.brother.com/g/b/files/dlf/doc100810/cv_hll2310d_use_oug_c.pdf) | 13 páginas em inglês sobre atolamentos e suprimentos |
| Epson | [Manual L3250/L3251](https://files.support.epson.com/docid/cpd6/cpd60187.pdf) | 21 páginas em português sobre Wi-Fi, cabeçote e atolamentos |

## Metadados das fontes

| Fonte | Fabricante | Idioma | Páginas usadas | Data do arquivo (metadado do PDF) | Licença |
| --- | --- | --- | --- | --- | --- |
| HP M304–M305, M404–M405: Guia do usuário | HP | Português | 12 | 2019-05-16 | Sem licença aberta. Direitos reservados; reprodução, adaptação ou tradução exigem autorização prévia por escrito, salvo exceções legais |
| Brother HL-L2350DW: Online User's Guide | Brother | Inglês | 13 | 2021-02-01 | Sem licença aberta. Reprodução ou distribuição exigem autorização prévia por escrito da Brother |
| Epson L3250/L3251: Manual do usuário | Epson | Português | 21 | 2021-12-20 | Sem licença aberta. Aviso de direitos reservados; reprodução sem autorização prévia por escrito da Seiko Epson é vedada |
| Canon G3010: limpeza da cabeça de impressão (seção HTML) | Canon | Português | Seção HTML, sem página | Não se aplica; consultada em 06/12/2026 | Sem licença aberta. O Manual Online proíbe copiar textos, fotos ou imagens, no todo ou em parte |

A versão do documento não consta nos arquivos consultados. O campo de autoria dos manuais é o próprio fabricante. As notas da versão publicada foram escritas pelo projeto.

**Levantamento de licenças (09/12/2026).** Nenhum dos quatro manuais tem licença aberta. As condições publicadas pelos fabricantes reservam os direitos e restringem a reprodução e a redistribuição. Esta leitura veio de buscas em páginas de termos e avisos de direitos, não da leitura integral de cada PDF, e não é parecer jurídico. O risco prático para o projeto está na publicação: o repositório não versiona os manuais nem o texto extraído, e a versão publicada responde com as notas originais do projeto. Trechos curtos de procedimentos aparecem nas respostas e nos arquivos `docs/resultados-*.json`. O autor informou, em 09/12/2026, que o docente liberou a exibição desses trechos e os demais pontos submetidos a ele. Essa liberação foi informada pelo autor, não consta de documento formal anexado ao repositório.

## Limites

A versão publicada não tem limite de uso por cliente. Na prática, o limite é a cota do provedor. A cobertura revisada é menor que o corpus extraído. Embeddings semânticos reduzem a dependência de palavras exatas, mas ainda podem errar em perguntas ambíguas ou muito diferentes do texto do manual. A verificação de IDs de citações garante que as referências existem no contexto, mas a fidelidade de uma frase livre ainda depende de conferência humana. A matriz é pequena e mede estes casos específicos. A seção HTML da Canon não é uma página PDF. O projeto é individual, formato informado pelo autor em 09/12/2026. A nota pertence à avaliação da disciplina.

Os metadados dos PDFs indicam criação de arquivo, não data de publicação. A base Supabase deve ser dedicada a um perfil de embeddings por vez.

A versão atual não tem síntese de contingência. Quando o modelo não produz uma resposta válida, a aplicação informa ausência de evidência. Os arquivos `docs/resultados-*.json` são registros de execuções anteriores e não foram reexecutados nesta revisão. Algumas dessas rodadas usaram o modo de hashing e a síntese revisada, que não existem mais no código atual.

## Continuidade e limites de uso

O laboratório optativo mostra os candidatos de cada busca realizada na consulta. O servidor calcula similaridade, coincidências lexicais e pontuação híbrida. O rastro expõe identificadores e metadados de referência, sem incluir o texto bruto dos trechos. A biblioteca agrupa as fontes do manifesto por modelo e assunto. A API verifica os identificadores reconhecíveis informados na pergunta contra o modelo selecionado e recompõe as referências dos trechos extraídos a partir da fonte e da página autorizada no manifesto.

As hipóteses iniciais de distância, tamanho de trecho e SDK deram lugar à configuração executada descrita acima. O uso do Ollama local manteve a avaliação independente de provedores pagos. A leitura das cópias locais identificou reserva de direitos na página PDF 1 da Brother e um aviso sobre reprodução e armazenamento na página PDF 230 da Epson. O acesso público a esses manuais foi confirmado na etapa inicial. A autorização formal para compartilhar ou hospedar os textos continua pendente.
