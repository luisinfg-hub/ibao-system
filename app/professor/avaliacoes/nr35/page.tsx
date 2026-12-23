"use client";

import { useState } from "react";
import Link from "next/link";

export default function Correcao() {
  const [score, setScore] = useState("2,6");
  const [approved, setApproved] = useState(false);
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/professor" className="text-sm font-semibold text-indigo-600">← Painel do professor</Link>
        <div className="mt-5 rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">Correção assistida</p>
          <h1 className="mt-1 text-2xl font-bold">NR-35 — Trabalho em Altura</h1>
          <p className="mt-1 text-sm text-gray-500">Aluno: Camila Rodrigues • Questão 2 • 3 pontos</p>
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <section className="rounded-2xl border bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold">Resposta do aluno</p>
            <p className="mt-4 leading-7 text-gray-700">A análise de riscos ajuda a identificar os perigos antes do trabalho começar. Assim é possível definir medidas de controle, equipamentos adequados e procedimentos seguros para reduzir a chance de acidentes.</p>
            <div className="mt-6 rounded-xl bg-gray-50 p-4"><p className="text-xs font-semibold text-gray-500">Critérios do professor</p><ul className="mt-2 list-disc pl-5 text-sm text-gray-600"><li>Identificar perigos e riscos</li><li>Propor medidas de controle</li><li>Relacionar prevenção e segurança</li></ul></div>
          </section>
          <section className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between"><div><p className="text-sm font-semibold">Sugestão da IA</p><p className="text-xs text-gray-500">Análise semântica baseada nos critérios</p></div><span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">Alta confiança</span></div>
            <div className="mt-5 rounded-xl border border-indigo-100 bg-indigo-50 p-5"><p className="text-3xl font-bold text-indigo-700">2,6 / 3,0</p><p className="mt-2 text-sm leading-6 text-gray-700">A resposta contempla os três conceitos principais e demonstra compreensão da finalidade da análise de riscos. Poderia detalhar melhor exemplos de medidas de controle.</p></div>
            <label className="mt-5 block text-sm font-semibold">Nota final</label>
            <input value={score} onChange={e=>setScore(e.target.value)} className="mt-2 w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-indigo-500" />
            <button onClick={()=>setApproved(true)} className="mt-4 w-full rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white">{approved?"Nota registrada ✓":"Aprovar nota e feedback"}</button>
            {approved && <p className="mt-3 text-center text-sm text-green-700">Correção finalizada. A nota será adicionada ao histórico do aluno.</p>}
          </section>
        </div>
      </div>
    </main>
  );
}
