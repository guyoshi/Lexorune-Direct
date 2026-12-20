# Teste de aceitação — antes do uso real

Cada cenário é testado no modo TESTE; marque resultados somente após confirmar na prática. Não use dados reais neste repositório público.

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
| Abrir chat novo | Retoma exatamente checkpoint confirmado, sem reiniciar. |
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
| Uso real em repo público | Bloqueia gravação real; explica tornar privado e obter consentimento. |

Verificação recomendada: primeira sessão parcial, novo chat retomando, conclusão, novo chat avançando, reset e nova aula A01. Os testes de voz/end-to-end exigem interação humana; a publicação dos arquivos não prova que foram executados.
