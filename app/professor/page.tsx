import Link from "next/link";

const students = [
  ["Ana Clara Souza","9,4","92%","Em dia"],
  ["Bruno Henrique Lima","8,8","87%","Em dia"],
  ["Camila Rodrigues","8,1","78%","Atenção"],
  ["Diego Martins","7,6","69%","Atenção"],
  ["Fernanda Alves","9,1","95%","Em dia"]
];

export default function ProfessorDashboard() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div><b className="text-xl">IBAO</b><p className="text-xs text-gray-500">Painel do professor</p></div>
          <Link href="/" className="text-sm font-semibold text-indigo-600">← Visão do aluno</Link>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-8">
        <p className="text-sm font-semibold text-indigo-600">Turma TST • 2026</p>
        <h1 className="mt-1 text-3xl font-bold">Olá, professor Ricardo</h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[["30","Alunos"],["8,7","Média da turma"],["6","Atividades para corrigir"],["2","Avaliações em andamento"]].map(([v,l])=>
            <div key={l} className="rounded-2xl border bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">{l}</p><b className="mt-2 block text-2xl">{v}</b></div>
          )}
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_.6fr]">
          <section className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between"><div><h2 className="font-semibold">Desempenho dos alunos</h2><p className="text-sm text-gray-500">Visão rápida da turma</p></div><span className="text-sm text-gray-400">Média 8,7</span></div>
            <div className="mt-5 divide-y">
              {students.map(([name,grade,progress,status])=><div key={name} className="flex items-center gap-4 py-4"><div className="h-9 w-9 rounded-full bg-gray-900 text-center pt-2 text-xs font-bold text-white">{name.split(" ").map(x=>x[0]).slice(0,2).join("")}</div><div className="min-w-0 flex-1"><p className="font-medium">{name}</p><p className="text-xs text-gray-500">Progresso {progress}</p></div><span className="font-semibold">{grade}</span><span className={status==="Atenção"?"rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-700":"rounded-full bg-green-50 px-3 py-1 text-xs text-green-700"}>{status}</span></div>)}
            </div>
          </section>
          <section className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="font-semibold">Pendências</h2>
            <div className="mt-4 space-y-3">
              <Link href="/professor/avaliacoes/nr35" className="block rounded-xl border p-4 hover:bg-gray-50"><p className="text-xs text-indigo-600">AVALIAÇÃO</p><p className="mt-1 font-medium">NR-35 • 12 respostas</p><p className="mt-1 text-xs text-gray-500">3 dissertativas aguardando revisão</p></Link>
              <div className="rounded-xl border p-4"><p className="text-xs text-indigo-600">TRABALHO</p><p className="mt-1 font-medium">Análise de riscos</p><p className="mt-1 text-xs text-gray-500">6 entregas aguardando correção</p></div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
