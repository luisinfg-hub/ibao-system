import Link from "next/link";

const stats = [
  ["Disciplinas", "7"],
  ["Atividades pendentes", "4"],
  ["Avaliações", "2"],
  ["Média geral", "8,7"]
];

const subjects = [
  { name: "NR-35 — Trabalho em Altura", teacher: "Prof. Ricardo Mendes", progress: "78%" },
  { name: "NR-06 — Equipamentos de Proteção", teacher: "Prof. Ana Paula", progress: "92%" },
  { name: "NR-10 — Segurança em Eletricidade", teacher: "Prof. Carlos Eduardo", progress: "64%" }
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-xl font-bold tracking-tight">IBAO</div>
            <div className="text-xs text-gray-500">Ambiente Virtual de Aprendizagem</div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-gray-500 sm:block">Turma TST • 2026</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white">LF</div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8">
          <p className="text-sm font-medium text-indigo-600">Olá, Luis 👋</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Seu painel acadêmico</h1>
          <p className="mt-2 text-gray-500">Acompanhe suas disciplinas, atividades, avaliações e desempenho.</p>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-2xl border bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-500">{label}</p>
              <p className="mt-2 text-2xl font-bold">{value}</p>
            </div>
          ))}
        </section>

        <section className="mt-10">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-semibold">Minhas disciplinas</h2>
              <p className="text-sm text-gray-500">Continue de onde parou.</p>
            </div>
            <Link href="/disciplinas" className="text-sm font-semibold text-indigo-600 hover:underline">Ver todas</Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {subjects.map((subject) => (
              <article key={subject.name} className="rounded-2xl border bg-white p-5 shadow-sm">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-700">
                  {subject.name.slice(0, 2)}
                </div>
                <h3 className="font-semibold">{subject.name}</h3>
                <p className="mt-1 text-sm text-gray-500">{subject.teacher}</p>
                <div className="mt-5">
                  <div className="mb-2 flex justify-between text-xs text-gray-500">
                    <span>Progresso</span><span>{subject.progress}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full rounded-full bg-indigo-600" style={{ width: subject.progress }} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold">Próxima avaliação</h2>
              <p className="mt-1 text-sm text-gray-500">NR-35 • Trabalho em Altura</p>
            </div>
            <Link href="/avaliacoes/nr35" className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800">
              Ver avaliação
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
