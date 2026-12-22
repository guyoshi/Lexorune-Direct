# Currículo Direct v2.1.0 — en-GB Pre-A1–B2, progressão em espiral
583 fichas, 2718 alvos, 17 checkpoints. Os 568 IDs e 2674 alvos originais foram preservados; 14 fichas de 3–4 expressões e um checkpoint inicial foram adicionados. As primeiras 26 fichas formam o núcleo comunicativo; depois aprofundar o repertório e percorrer os 15 módulos. IDs físicos não representam ordem didática. 

## Núcleo inicial (seguir next)
| Ordem | ID | Objetivo |
|---:|---|---|
| 1 | A01 | Cumprimentar e despedir-se |
| 2 | A02 | Apresentar-se |
| 3 | A03 | Perguntar como está |
| 4 | A04 | Cortesia |
| 5 | A05 | Pedir apoio na conversa |
| 6 | A569 | Origem e residência |
| 7 | A570 | Idiomas e comunicação |
| 8 | A10 | Agradecer e pedir licença — vocabulário em contexto |
| 9 | A571 | Gostos e interesses |
| 10 | A572 | Rotina simples |
| 11 | A573 | Família e pessoas |
| 12 | A574 | Capacidades |
| 13 | A575 | Posse e objetos úteis |
| 14 | A33 | Expressar necessidade e vontade — vocabulário em contexto |
| 15 | A576 | Pedir comida e bebida |
| 16 | A577 | Preço e pagamento |
| 17 | A24 | Identificar algo — vocabulário em contexto |
| 18 | A40 | Perguntar onde fica algo — vocabulário em contexto |
| 19 | A44 | Pedir ajuda — vocabulário em contexto |
| 20 | A22 | Dizer como está — vocabulário em contexto |
| 21 | A578 | Ontem: contar um fato |
| 22 | A579 | Ontem: perguntar e negar |
| 23 | A580 | Amanhã: planos simples |
| 24 | A581 | Combinar um encontro |
| 25 | A582 | Opinião e justificativa |
| 26 | A583 | primeira conversa completa |

Com duas fichas por dia, núcleo ~13 sessões, mera estimativa. Não certificar níveis por contagem. Os modelos de passado/futuro são fórmulas fixas, não domínio da gramática. O restante aprofunda os mesmos temas e novas competências. Fichas básicas A06–A49 são intercaladas por tema após o núcleo, sem reapresentar formas já verificadas independentemente; os módulos restantes preservam sequência temática. route.json contém a rota exata, para manutenção e migração; carga diária continua apenas pela ficha ativa e next.

## Módulos de origem (IDs físicos, não sequência)
| Módulo | Nível de referência | Tema | Aulas | Fichas | Alvos |
|---|---|---|---|---:|---:|
| 1 | Pre-A1 | Ilha + núcleo comunicativo | A01–A49, A569–A583 | 64 | 219 |
| 2 | A1 | Vila das Conexões | A50–A113 | 64 | 318 |
| 3 | A1 | Floresta da Rotina | A114–A163 | 50 | 243 |
| 4 | A1 | Cidade das Possibilidades | A164–A210 | 47 | 240 |
| 5 | A1 | Deserto dos Exploradores | A211–A248 | 38 | 170 |
| 6 | A2 | Montanhas do Tempo | A249–A285 | 37 | 185 |
| 7 | A2 | Portal do Amanhã | A286–A315 | 30 | 142 |
| 8 | A2 | Oceano das Conversas | A316–A345 | 30 | 136 |
| 9 | A2 | Reino da Independência | A346–A378 | 33 | 154 |
| 10 | B1 | Vale dos Caminhos | A379–A414 | 36 | 166 |
| 11 | B1 | Ruínas das Memórias | A415–A445 | 31 | 142 |
| 12 | B1 | Porto dos Encontros | A446–A475 | 30 | 148 |
| 13 | B2 | Cidade das Invenções | A476–A509 | 34 | 156 |
| 14 | B2 | Ilhas do Debate | A510–A540 | 31 | 155 |
| 15 | B2 | Observatório das Ideias | A541–A568 | 28 | 144 |
| Total | Pre-A1–B2 | Comunicação funcional | A01–A583 | 583 | 2718 |


Carregamento pequeno: para A<n>, bloco = floor((n−1)/6)+1, com 3 dígitos, linha = ((n−1) mod 6)+1. Ex.: A02 = cards/block-001.jsonl linha 2; A07 = block-002 linha 1; A568 = block-095 linha 4; A583 = block-098 linha 1. Use fetch_file start_line=end_line=linha; fallback leia só esse bloco de seis fichas, selecione a linha exata. Não ler os 98 blocos. Cada ficha contém id, prev, next, module, level, phase, type, title, grammar, phonology, task, targets (IDs únicos), review (IDs prévios) e regras. A568 é a última ficha da rota; A583 é checkpoint inicial, não fim. Siga next; nunca incremente ID. O estado prevalece sobre a data; em versão legada, preservar evidências e selecionar primeiro ID não concluído em route.json após finalizar checkpoint aberto.

Grammar e task são escopo de fase: só as estruturas apresentadas explicitamente na ficha atual ou anteriores podem ser usadas como alvo de avaliação/nova aprendizagem. Slots admitem repertório ensinado, apoio em português e nomes fictícios. Fórmulas fixas já modeladas não significam domínio geral de sua gramática; itens de mesma grafia/sentido distinto têm IDs separados. Formas britânicas como modelo; aceitar outras legítimas. Checkpoints não têm alvos novos: combinar oralmente conteúdos demonstrados e tarefas de compreensão, produção e interação; níveis CEFR são referência, não certificado. Repetir prática livre graduada, leitura/escuta compatíveis e conversação real para autonomia. Nunca tratar só número de fichas, palavras ou horas como B2. Ao finalizar, seguir prática de transferência e revisar lacunas, não declarar fluência certificada.
