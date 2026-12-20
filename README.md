# Davi English — Lexorune Direct

Curso guiado de comunicação em inglês britânico, sem gamificação. 20 minutos por dia inicialmente. Uma ação de cada vez, fala e escuta desde a primeira aula.

## Começar (teste do método)
Abra uma conversa nova com GitHub conectado e envie:
> Leia https://github.com/guyoshi/davienglish/blob/main/INSTANT.md, SKILL.md, CURRICULO.md e state/test.json da main. Estou no modo TESTE. Carregue o estado no texto antes de ativarmos a voz; confirme em uma frase a aula e os alvos. Quando eu disser 'Vamos estudar inglês', comece a primeira atividade pendente, sem explicar o sistema.

Depois da confirmação de leitura, ative a voz, se disponível, e diga: Vamos estudar inglês. A01 deve seguir Hello → Good morning → Goodbye, depois escuta/recuperação/diálogo sem modelo. O protocolo curto INSTANT.md é obrigatório também no modo Instant. Se o modo de voz não puder ler/escrever GitHub, prepare a sessão e salve no chat textual; não afirme que salvou sem confirmação.

Comandos naturais:
- **Vamos estudar inglês**: retoma uma sessão em aberto ou abre a próxima.
- **Por hoje chega**: salva checkpoint e encerra.
- **Reiniciar tudo**: no modo TESTE, restaura o estado inicial, inicia nova geração e descarta todo o progresso ativo do teste; preserva o currículo. O histórico Git não é apagado.
- **Relatório**: mostra evolução e próximo objetivo.

## Privacidade e uso real
Este repositório foi criado público. Enquanto estiver público, só use dados fictícios/de teste, sem áudio, transcrições, nomes, informações pessoais ou resultados reais do aluno. Antes de iniciar com o aluno real, torne o repositório privado, confirme autorização do aluno e acesso de escrita da conta de IA. O estado real permanece vazio até lá. Não copie o estado de teste para o real. Git preserva versões antigas: reset não é eliminação de dados.

## Arquivos
- SKILL.md: protocolo operacional, obrigatório em cada nova conversa.
- CURRICULO.md: sequência fixa de competências e aulas iniciais.
- state/test.json: estado descartável da simulação.
- state/learner.json: estado inicial real, bloqueado enquanto público.
- TESTES.md: cenários de validação.

Inspirado em Lexorune: aprendizagem por blocos, recuperação ativa, aplicação contextual, revisão cumulativa, evidência antes de declarar competência. Currículo experimental, não certificação de nível.
