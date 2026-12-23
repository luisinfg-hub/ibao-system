# ARCHITECTURE.md — IBAO

## Direção técnica inicial

- Next.js
- TypeScript
- Tailwind CSS
- PostgreSQL
- Autenticação por perfil
- Vercel para deploy
- Integração com modelo de IA para correção assistida

A stack pode ser ajustada antes da implementação, mas mudanças devem ser registradas em DECISIONS.md.

## Domínio

IBAO
└── Turmas
    ├── Alunos
    ├── Professores
    ├── Disciplinas
    ├── Conteúdos
    ├── Atividades
    ├── Trabalhos
    ├── Avaliações
    │   ├── Questões
    │   └── Respostas
    └── Histórico / Notas

## Entidades conceituais

- User
- StudentProfile
- TeacherProfile
- Class
- Subject
- Content
- Assignment
- Submission
- Assessment
- Question
- Answer
- Grade
- Feedback
- AssessmentEvent

## Requisitos importantes

### Histórico

Notas e eventos acadêmicos devem ser rastreáveis.

### Avaliações

Uma avaliação pode conter questões objetivas e dissertativas.

### IA

A correção assistida deve guardar, quando aplicável:

- critérios usados
- resposta do aluno
- nota sugerida
- justificativa
- decisão final do professor

### Eventos

Registrar eventos de foco/saída da avaliação com timestamp.

## Segurança e privacidade

Não armazenar dados sensíveis desnecessários.

Recursos de monitoramento devem ser transparentes para o aluno e não devem afirmar fraude automaticamente.

## Escalabilidade

Embora o protótipo tenha uma turma, o domínio deve permitir múltiplas turmas e cursos futuramente.
