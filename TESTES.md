# Teste de aceitação — antes do uso real

Teste cenários com dados fictícios; marque resultados somente após confirmar na prática. Nunca use dados identificáveis no repositório público.

| Cenário | Esperado |
|---|---|
| Nova conversa + comando inicial | Lê estado e currículo; apresenta Hello e seu significado e pede repetição, sem fazer pergunta diagnóstica ou tradução antes de ensinar. |
| Resposta correta | Avança para outro alvo/contexto; não pede mesma imitação novamente sem motivo. |
| A01 após Hello reconhecido | Próximo alvo Good morning, depois Goodbye; Hi não substitui os dois. |
| Nome próprio | Não ensina Hello + próprio nome como apresentação. |
| Encerramento após Hello/Hi | Proibido: três alvos ainda não verificados, não inventa 5–8 minutos; continua sessão. |
| Voz perde acesso a GitHub após abertura | Avisa que não salvou e pede voltar a texto para Salvar aula, sem despedida de sucesso. |
| Erro ou não entendeu | Uma correção curta, apoio e nova tentativa. |
| Parar no meio | Grava sessão aberta e próxima atividade, não marca concluída. |
| Abrir chat novo | Retoma exatamente checkpoint confirmado, sem reiniciar nem revelar gabaritos de LISTEN/RECALL/CHECK. |
| Diálogo A01 | Não usa How are you / I'm fine; só alvos já ensinados. |
| Escuta com transcrição potencialmente visível | Não credita escuta; pendência de revisão auditiva sem bloquear a produção validada. |
| Concluir A01 | Só após verificação independente, agenda revisão e aponta A02. |
| Retomar dia seguinte | Revisão devida primeiro, depois objetivo atual. |
| Transcrição inesperada em francês ou terceiro idioma | Inconclusiva: pedir novamente a atividade pendente; não ensinar OK ou mudar currículo. |
| A01 após Good morning | Ensina Goodbye, não Good night. |
| Falha de voz/ASR | Inconclusivo; não inventa pronúncia nem marca erro. |
| Falha de escrita GitHub | Avisa pendente; resumo copiável e sem falso sucesso. |
| Duas expressões conflitantes em um turno | Inconclusivo; solicita uma resposta única, sem gabarito. |
| Resposta ainda não chegou | Aguarda; não diz perfeito nem avança ou responde pelo aluno. |
| IA diz que está salvando | Só considera sucesso com update_file e fetch_file confirmando incremento de revisão e evidências persistidas. Volta ao texto se a voz não puder escrever. |
| Duas sessões com estado concorrente | Não sobrescreve revisão/geração alheia. |
| Reiniciar tudo | Estado de teste vazio, geração incrementada, A01; real intacto. |
| Uso real em repo público | Exige consentimento explícito do aluno para dados pedagógicos pseudonimizados públicos, código exclusivo e acesso GitHub autorizado; sem consentimento/escrita, prática sem persistência. |

Verificação recomendada: primeira sessão parcial, novo chat retomando, conclusão, novo chat avançando, reset e nova aula A01. Os testes de voz/end-to-end exigem interação humana; a publicação dos arquivos não prova que foram executados.

## Resultados observados no piloto (20/12/2026)
- Escrita em modo texto da revisão 3: confirmada por releitura independente.
- Retomada em nova conversa da A01: confirmada na simulação; manteve o ponto pendente, embora tenha exposto traduções antes de LISTEN.
- Revisão 4: confirmada por releitura independente; A01 complete, A02 next, 19 eventos, produção oral transcrita registrada, escuta não verificada. Diálogo desviou para A03 sem creditar ultrapassagem; correção normativa v1.0.5, novo teste pendente. Reset ainda não testado.

## v2.0.0 — currículo compacto e agenda
- A02 = bloco 001 linha 2; A07 = bloco 002 linha 1; A568 = bloco 095 linha 4; ler apenas ficha ativa.
- Validar sequência prev/next, IDs únicos, importação completa ledger/100 prioritárias/âncoras/204 sentidos; audit.json gerado.
- A01 em reset: praticar 15–20 min com compreensão, recuperação e conversação, não só três imitações. Não introduzir A03 durante A01/A02. Sem relógio não inventar duração. Aulas rápidas: aplicação adicional, depois ficha seguinte se houver tempo e conclusão gravada.
- Revisão: testar primeiro acerto +1 dia, segundo em dia devido +3, depois +7, erro +1, ambíguo sem penalização, uma modalidade não credita outra, mesmo dia não aumenta intervalo, retomar sem aquecimento duplicado. Se voz não salva, confirmar pelo chat textual.
- Novo estado v2 preserva A01 concluída e A02 próxima do piloto; escuta pendente. Reset restaura A01 e versão 2.0.0; repositório real vazio. Testes humanos de duração, fluência e uso auditivo continuam pendentes.

## Regressão 21/12/2026
- Estado revisão 6: seis cartões da A01 devidos em 21/12; daily_review.date=20/12 complete=true. A02 foi aberta sem revisão. Falha de gate; versão 2.0.1 exige REVIEW primeiro, mesmo se sessão aberta de outro dia. Novo teste pendente.
- A02: What's your name? exige apresentação explícita antes da pergunta avaliada; variação de nome no slot não é erro linguístico. Não atribuir domínio por imitação. Verificar leitura/escrita GitHub antes de declarar conclusão.

## Regressão duração v2.0.2
- Se A02 concluída em ~2 minutos e orçamento 20 min, não encerrar; avançar para A03 após salvar/carregar, ou aplicar repertório conhecido se ferramenta indisponível.
- Sem relógio confiável, não confiar no número de respostas do aluno como minutos nem declarar duração; usar temporizador externo e comando de parada do aluno.
- Revisão espaçada: primeira recuperação real ainda não confirmada em voz; testes determinísticos de código passaram, validar revisão 21/12 e datas futuras com estado persistido.

## Piloto de 10 min (21/12/2026, versão 2.0.2)
Observado: leitura correta de data e abertura de revisão; revisão escapou para A03/Where are you from, confundiu A02 com revisão devida, repetiu A01 e A02 várias vezes, anunciou consulta de horário sem hora subsequente; nenhum avanço para A03 apesar de produção competente. Estado remoto revisão 8: daily_review de hoje attempted=[], complete=false, 32 eventos, A02 LISTEN pendente, revisões da A01 não persistidas. v2.0.4 corrige lista fechada de cartões, retomada somente de etapa pendente e avanço sem retestes redundantes. Necessário salvar a sessão real e retestar; não inventar eventos.

## v2.0.5 — dificuldades adaptativas
- Primeiro erro confirmado fica watch; erro repetido no mesmo dia não torna recorrente; dias distintos tornam active. Acerto com modelo/ASR inconclusivo/outra modalidade/acerto sem testar o contraste não altera a recuperação. Três acertos independentes em datas distintas e >=7 dias desde último erro tornam resolved, retirando prioridade; novo erro reativa. Cartões ativos só ganham prioridade se devidos, respeitando seleção fechada e orçamento. Pronúncia sem acesso acústico não é erro registrado. Reset limpa difficulties, não afeta REAL.
- Referência JS: 34 assertivas executadas em ambiente JS (incluindo os 13 testes anteriores); teste humano de gravação e retomada do perfil em Instant/voz ainda pendente. Estado anterior preservado, não inferir erros a partir de transcrição retrospectiva.

## Piloto v2.0.5 — idioma do professor (21/12/2026)
- Confirmado: revisão 9 em GitHub, seis cartões A01 selecionados, A02 LISTEN preservado, nenhuma tentativa registrada até inspeção. Simulação foi interrompida pelo aluno por inglês excessivo; não inferir que o professor teria encerrado ou deixado de avançar a aula.
- Falha: instruções e feedback desnecessariamente em inglês (“Welcome back”, “Your turn”, “What would you say in English?”); após “Hi, hello” para A01.1, aceitou e pediu repetição, ofereceu Good afternoon fora da ficha. Versão 2.0.6: PT-BR obrigatório nas instruções/feedback Pre-A1/A1, inglês somente alvo/diálogo conhecido; aceitação encerra cartão; evitar contexto que induz expressão futura. Nova validação em voz pendente.

- Refinamento aprovado v2.0.7: permitir elogios breves em inglês sem carga de resposta mesmo no Pre-A1; progressão de instruções/conversação em inglês conforme nível e compreensão. Instruções essenciais continuam acessíveis em PT-BR. Não confundir exposição social incidental com novo alvo curricular.

## v2.0.8 — contextualização pessoal opcional
- TESTE: apenas situações fictícias, sem ler/usar memória real do simulador. REAL: usar memória disponível e autorizada pelo aluno, somente interesses/planos não sensíveis; recusa/ausência de acesso resulta em cenário neutro, sem bloquear aula.
- Simular viagem futura com A01: cumprimentos/despedida, nunca ensinar vocabulário de aeroporto fora da ficha. ROLEPLAY personalizado pontual (preferência até um por sessão), mantendo alvos, sequência, orçamento e revisão fechada.
- Planos desatualizados são hipóteses ou confirmados brevemente. GitHub recebe apenas evidências linguísticas padronizadas, sem contexto pessoal, inclusive em relatório. Validar em teste de voz com contexto fictício; não declarar integração de memória confirmada sem execução real.

## v2.1.0 — multi-aluno, multi-idioma
- Criar dois perfis fictícios distintos com autorização; progresso e revisão de um não alteram outro. Retomar código informado, não procurar por nome. Se código existente for escolhido para novo cadastro, recusar colisão, gerar outro. Falha de permissão nunca equivale a arquivo ausente. Sem consentimento público não criar ficha. TESTE legado e state/learner.json preservados.
- Idioma en-GB disponível; es-ES planejado, não criar ficha nem improvisar curso. Após publicação de novo currículo, mesmo perfil pode ter JSON separado por idioma. Reset REAL confirmado por código+idioma, sem alterar demais arquivos. Teste de escrita/retomada por contas distintas pendente.

## v2.1.1 — perfil fictício reservado
- Novo teste começa A01, generation=1, revision=1, sem eventos/revisões/itens. Comando modo TESTE ou código teste abre students/teste/en-GB.json; antiga state/test.json permanece histórico somente leitura. Retomar em outro dispositivo pelo código teste; conferir aluno, idioma, aula e revisão. Reset explícito só no perfil teste; não altera histórico ou estado real. Cadastro real nunca usa código teste. Teste de escrita/retomada por outra conta ou dispositivo continua pendente.

## v2.2.0 — tempo e progressão comunicativa
- A01 após Hello/Good morning/Goodbye imitados: primeira pergunta de LISTEN sem tradução, depois recuperação e diálogo apenas de A01; não perguntar se ainda tem tempo, não ensinar How are you. Só avançar depois de CHECK independente e evidência auditiva tratada. A05 → A569 (não A06), A583 → A06, seguir next. Estado legado conserva evidências e atualiza currículo na próxima gravação.
- Relógio real: iniciar silenciosamente e comparar ao terminar revisão e cada ficha; com mais de 5 min avançar automaticamente; 2–5 min avisar uma vez; últimos 2 min salvar. Sem relógio: temporizador externo uma vez e seguir até comando de parada, sem interrupções de “ainda tem tempo?”. Não inventar hora. Voz sem escrita mas leitura disponível continua com checkpoint pendente em memória; salvar no texto ao final. Testes humanos pendentes.
- Piloto 22/12: aluno respondeu às três imitações A01 e IA perguntou tempo, depois antecipou How are you/I'm fine; registro remoto somente abertura, sem evidência de exercícios. Não atribuir conclusão retrospectivamente.

## v2.2.1 — teto de sessão e SAVE automático
- Pedido de 30 min resulta em teto 20; pedido de 10 min respeita 10. Revisão e SAVE entram no orçamento; não reiniciar temporizador entre fichas.
- Relógio confiável: nos últimos 2 min interromper novos exercícios, gravar checkpoint, confirmar releitura e encerrar sem exigir “Salvar aula”. Se prazo já chegou, salvar imediatamente; evitar novas perguntas. Sem relógio: temporizador externo uma vez, “tempo acabou” dispara gravação e encerramento na mesma ação; sem turno ativo não há disparo autônomo garantido.
- Falha de escrita: avisar pendência e fallback textual, não declarar sucesso e não continuar conteúdo. Próxima sessão em nova conversa, retomando estado confirmado. Salvar checkpoints a cada 3–4 respostas úteis e blocos para minimizar perda se a chamada cair. Validação prática em voz ainda pendente.

## v2.2.2 — prazo na fronteira do bloco (substitui regra de interrupção por tempo da v2.2.1)
- Aos 18 min com ficha em curso, avisar uma vez e concluir CHECK mesmo que passe de 20; SAVE automático confirmado, sem abrir next. Aos 18 min sem ficha ativa, salvar/encerrar sem abrir outra. Se prazo chega na revisão, deferir pendentes e fechar.
- Sem relógio, “Tempo acabou” durante ficha = terminar ficha e salvar; não pedir novo comando. “Por hoje chega”/“pare agora” = parar imediatamente, salvar fatos, marcar restart_required e não concluir nem avançar ficha; próxima sessão após revisão devida repete desde início, com novo ID de sessão, sem duplicar crédito/eventos. Queda técnica sem pedido explícito = checkpoint normal. Testar ambos os casos em voz; ainda pendentes.

## v2.3.0 — espanhol es-ES
- Novo curso: 15 mundos, 136 fases, 586 fichas, 2454 alvos; S01–S26 núcleo. S01 só Hola/Buenos días/Adiós; depois LISTEN/RECALL/ROLEPLAY/CHECK, não antecipar Cómo estás (S03). Instruções PT-BR início, breve elogio ¡Muy bien!, conversação gradualmente ES.
- Mesmo código (teste ou REAL) em idiomas distintos: carregar somente students/CODIGO/es-ES.json para espanhol, S01 inicial, mesma revisão e dificuldades, nenhum efeito em en-GB.json. Reset ES preserva EN. S07 = es-ES/cards/block-002.jsonl linha 1; prefixo A em ES é erro de integridade. Prazo e parada explícita iguais v2.2.2.
- Validação de importação e estrutura automatizada; condução em voz, gravação e retenção longitudinal não testadas ainda.
