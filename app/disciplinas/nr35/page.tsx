import Link from "next/link";

export default function NR35() {
  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <Link href="/disciplinas" className="text-sm font-semibold text-indigo-600">← Disciplinas</Link>
        <div className="mt-6 rounded-3xl border bg-white p-8 shadow-sm">
          <p className="text-sm font-bold text-indigo-600">NR-35</p>
          <h1 className="mt-2 text-3xl font-bold">Trabalho em Altura</h1>
          <p className="mt-3 max-w-2xl text-gray-500">Estudo dos requisitos para planejamento, organização e execução segura de atividades em altura.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-gray-50 p-5"><b>6</b><p className="mt-1 text-sm text-gray-500">Conteúdos</p></div>
            <div className="rounded-2xl bg-gray-50 p-5"><b>4</b><p className="mt-1 text-sm text-gray-500">Atividades</p></div>
            <div className="rounded-2xl bg-gray-50 p-5"><b>1</b><p className="mt-1 text-sm text-gray-500">Avaliação</p></div>
          </div>
          <div className="mt-8 rounded-2xl border p-5">
            <p className="text-sm text-gray-500">Próximo conteúdo</p>
            <h2 className="mt-1 font-semibold">Sistemas de proteção contra quedas</h2>
            <p className="mt-2 text-sm text-gray-500">Apostila • 18 min de leitura</p>
          </div>
          <Link href="/avaliacoes/nr35" className="mt-6 inline-block rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white">Iniciar avaliação NR-35</Link>
        </div>
      </div>
    </main>
  );
}
