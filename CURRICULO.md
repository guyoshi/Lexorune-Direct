# Currículo Direct v2.0.0 — en-GB Pre-A1–B2
Fonte operacional: fichas JSONL em cards/; este índice é para acompanhamento, NÃO apresentar ao aluno. A01–A05 e seus IDs preservados por compatibilidade. A06+ reorganizado antes de qualquer progresso nessas aulas.

| Módulo | Nível de referência | Tema | Aulas | Fichas | Alvos |
|---|---|---|---|---:|---:|
| 1 | Pre-A1 | Ilha das Primeiras Palavras | A01–A49 | 49 | 175 |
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
| Total | Pre-A1–B2 | Comunicação funcional | A01–A568 | 568 | 2674 |

Carregamento pequeno: para A<n>, bloco = floor((n−1)/6)+1, com 3 dígitos, linha = ((n−1) mod 6)+1. Ex.: A02 = cards/block-001.jsonl linha 2; A07 = block-002 linha 1; A568 = block-095 linha 4. Use fetch_file start_line=end_line=linha; fallback leia só esse bloco de seis fichas, selecione a linha exata. Não ler os 95 blocos. Cada ficha contém id, prev, next, module, level, phase, type, title, grammar, phonology, task, targets (IDs únicos), review (IDs prévios) e regras. Última ficha não tem próxima. O estado prevalece sobre a data.

Grammar e task são escopo de fase: só as estruturas apresentadas explicitamente na ficha atual ou anteriores podem ser usadas como alvo de avaliação/nova aprendizagem. Slots admitem repertório ensinado, apoio em português e nomes fictícios. Fórmulas fixas já modeladas não significam domínio geral de sua gramática; itens de mesma grafia/sentido distinto têm IDs separados. Formas britânicas como modelo; aceitar outras legítimas. Checkpoints não têm alvos novos: combinar oralmente conteúdos demonstrados e tarefas de compreensão, produção e interação; níveis CEFR são referência, não certificado. Repetir prática livre graduada, leitura/escuta compatíveis e conversação real para autonomia. Nunca tratar só número de fichas, palavras ou horas como B2. Ao finalizar, seguir prática de transferência e revisar lacunas, não declarar fluência certificada.
