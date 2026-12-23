"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Avaliacao() {
  const [events, setEvents] = useState(0);
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) setEvents((value) => value + 1);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between rounded-2xl border bg-white p-5 shadow-sm">
          <div><p className="text-xs font-bold uppercase tracking-wide text-indigo-600">Avaliação</p><h1 className="font-bold">NR-35 — Trabalho em Altura</h1></div>
          <div className="text-right"><p className="text-xs text-gray-500">Tempo</p><p className="font-semibold">48:32</p></div>
        </div>

        <div className="mt-6 space-y-5">
          <section className="rounded-2xl border bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-gray-500">Questão 1 de 10 • 1 ponto</p>
            <h2 className="mt-3 text-lg font-semibold">Qual é uma medida fundamental antes do início de um trabalho em altura?</h2>
            <div className="mt-5 space-y-3">
              {["Avaliar os riscos da atividade", "Ignorar as condições meteorológicas", "Dispensar treinamento", "Trabalhar sem planejamento"].map((option) => (
                <label key={option} className="flex cursor-pointer items-center gap-3 rounded-xl border p-4 hover:bg-gray-50">
                  <input type="radio" name="q1" />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-gray-500">Questão 2 de 10 • 3 pontos • Dissertativa</p>
            <h2 className="mt-3 text-lg font-semibold">Explique por que a análise de riscos é importante antes da execução de um trabalho em altura.</h2>
            <textarea
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              className="mt-5 min-h-48 w-full rounded-xl border p-4 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Digite sua resposta. O sistema salva seu progresso automaticamente..."
            />
            <p className="mt-2 text-xs text-gray-400">{answer.length} caracteres • salvamento automático ativo</p>
          </section>

          {events > 0 && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Evento de atenção registrado durante esta avaliação: {events}.
            </div>
          )}

          <div className="flex items-center justify-between">
            <Link href="/disciplinas/nr35" className="text-sm font-semibold text-gray-500">Sair da avaliação</Link>
            <button className="rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white">Finalizar avaliação</button>
          </div>
        </div>
      </div>
    </main>
  );
}
