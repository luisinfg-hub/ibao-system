import Link from "next/link";

const subjects = [
  ["NR-35", "Trabalho em Altura", "78%"],
  ["NR-06", "Equipamentos de Proteção", "92%"],
  ["NR-10", "Segurança em Eletricidade", "64%"],
  ["NR-12", "Segurança em Máquinas", "81%"],
  ["NR-18", "Construção Civil", "55%"],
  ["NR-20", "Inflamáveis e Combustíveis", "48%"]
];

export default function Disciplinas() {
  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-semibold text-indigo-600">← Dashboard</Link>
        <h1 className="mt-6 text-3xl font-bold">Disciplinas</h1>
        <p className="mt-2 text-gray-500">Conteúdos e atividades da sua turma.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {subjects.map(([code, name, progress]) => (
            <Link key={code} href={code === "NR-35" ? "/disciplinas/nr35" : "#"} className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="text-sm font-bold text-indigo-600">{code}</div>
              <h2 className="mt-2 font-semibold">{name}</h2>
              <p className="mt-4 text-sm text-gray-500">{progress} concluído</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
