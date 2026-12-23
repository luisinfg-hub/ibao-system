# AGENTS.md — IBAO

## Contexto

Estamos construindo o protótipo do Ambiente Virtual de Aprendizagem do IBAO para uma turma de Técnico em Segurança do Trabalho.

## Objetivo do protótipo

Demonstrar uma experiência completa de ensino e avaliação:

Aluno → conteúdo → atividade/prova → resposta dissertativa → monitoramento da avaliação → correção assistida por IA → professor revisa → nota/histórico atualizado.

## Regras de desenvolvimento

1. Priorize o MVP e a experiência de demonstração.
2. Não implemente funcionalidades fora do escopo sem registrar a decisão.
3. Não tratar eventos de perda de foco como prova de fraude; são apenas eventos de atenção para análise do professor.
4. A IA sugere correções/notas; a decisão final é sempre do professor.
5. Questões dissertativas devem ser avaliadas semanticamente, não apenas por correspondência literal de palavras.
6. Preserve histórico acadêmico e rastreabilidade das ações.
7. A interface deve ser simples, moderna, responsiva e em português do Brasil.
8. Use dados fictícios de Segurança do Trabalho no protótipo.
9. Evite overengineering. O protótipo precisa ser demonstrável e fácil de evoluir.
10. Não adicionar dependências sem necessidade.

## Fluxo principal

Login → Dashboard do aluno → Disciplina → Conteúdo → Avaliação → Resposta → Finalização → Dashboard professor → Correção IA → Aprovação/alteração → Histórico.

## Perfis

### Aluno
Acessa disciplinas, conteúdos, atividades, trabalhos, avaliações, notas, feedbacks e histórico.

### Professor
Gerencia conteúdos, atividades, trabalhos, avaliações, correções, notas e acompanhamento dos alunos.

### Administrador
Futuro.

## Escopo P0

- Login
- Dashboard aluno
- Dashboard professor
- Turma
- Disciplinas
- Conteúdos
- Atividades
- Trabalhos
- Avaliações
- Questões dissertativas
- Notas
- Histórico

## Escopo P1

- Correção assistida por IA
- Monitoramento de foco
- Desempenho individual
- Feedback
- Análise da turma

## Fora do MVP

- Reconhecimento facial
- Proctoring avançado por câmera
- Financeiro
- Matrículas
- Certificados
- Videoconferência
- App mobile nativo
- Integrações externas complexas

## Regra para agentes

Antes de alterar arquitetura, banco de dados ou fluxo principal, consulte os documentos do projeto e registre decisões relevantes em `DECISIONS.md`.
