# Teste de aceitação — antes do uso real

Cada cenário é testado no modo TESTE; marque resultados somente após confirmar na prática. Não use dados reais neste repositório público.

| Cenário | Esperado |
|---|---|
| Nova conversa + comando inicial | Lê estado e currículo; apresenta Hello e seu significado e pede repetição, sem fazer pergunta diagnóstica ou tradução antes de ensinar. |
| Resposta correta | Varia contexto; não repete elogio vazio. |
| Erro ou não entendeu | Uma correção curta, apoio e nova tentativa. |
| Parar no meio | Grava sessão aberta e próxima atividade, não marca concluída. |
| Abrir chat novo | Retoma exatamente checkpoint confirmado, sem reiniciar. |
| Concluir A01 | Só após verificação independente, agenda revisão e aponta A02. |
| Retomar dia seguinte | Revisão devida primeiro, depois objetivo atual. |
| Falha de voz/ASR | Inconclusivo; não inventa pronúncia nem marca erro. |
| Falha de escrita GitHub | Avisa pendente; resumo copiável e sem falso sucesso. |
| Duas sessões com estado concorrente | Não sobrescreve revisão/geração alheia. |
| Reiniciar tudo | Estado de teste vazio, geração incrementada, A01; real intacto. |
| Uso real em repo público | Bloqueia gravação real; explica tornar privado e obter consentimento. |

Verificação recomendada: primeira sessão parcial, novo chat retomando, conclusão, novo chat avançando, reset e nova aula A01. Os testes de voz/end-to-end exigem interação humana; a publicação dos arquivos não prova que foram executados.
