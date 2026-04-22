"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  limparHistorico,
  removerDoHistorico,
} from "@/store/companySlice";
import type { NivelRisco } from "@/types/company";
import { RiskBadge } from "./RiskBadge";

type FiltroNivel = "todos" | NivelRisco;
type Ordenacao = "recente" | "score_desc" | "score_asc";

const ROTULOS_FILTRO: Record<FiltroNivel, string> = {
  todos: "Todos",
  baixo: "Baixo",
  medio: "Médio",
  alto: "Alto",
};

const ROTULOS_ORDENACAO: Record<Ordenacao, string> = {
  recente: "Mais recente",
  score_desc: "Score ↓",
  score_asc: "Score ↑",
};

function formatarData(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatarCnpj(cnpj: string): string {
  const d = cnpj.replace(/\D/g, "").padStart(14, "0");
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12, 14)}`;
}

export function HistoryList() {
  const dispatch = useAppDispatch();
  const historico = useAppSelector((s) => s.company.historico);

  const [filtro, setFiltro] = useState<FiltroNivel>("todos");
  const [ordenacao, setOrdenacao] = useState<Ordenacao>("recente");

  const visiveis = useMemo(() => {
    const filtrados =
      filtro === "todos"
        ? historico
        : historico.filter((r) => r.nivel === filtro);

    const copia = [...filtrados];
    if (ordenacao === "score_desc") copia.sort((a, b) => b.score - a.score);
    else if (ordenacao === "score_asc") copia.sort((a, b) => a.score - b.score);
    return copia;
  }, [historico, filtro, ordenacao]);

  if (historico.length === 0) {
    return (
      <section className="w-full max-w-xl text-center text-sm text-zinc-500">
        Nenhuma consulta no histórico ainda.
      </section>
    );
  }

  return (
    <section className="w-full max-w-xl">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-700">
          Histórico ({historico.length})
        </h3>
        <button
          onClick={() => dispatch(limparHistorico())}
          className="text-xs text-red-600 hover:text-red-800 underline"
        >
          Limpar tudo
        </button>
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">Nível:</span>
          <div className="flex gap-1">
            {(Object.keys(ROTULOS_FILTRO) as FiltroNivel[]).map((f) => (
              <button
                key={f}
                onClick={() => setFiltro(f)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  filtro === f
                    ? "bg-zinc-900 text-white"
                    : "bg-zinc-200 text-zinc-700 hover:bg-zinc-300"
                }`}
              >
                {ROTULOS_FILTRO[f]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">Ordenar:</span>
          <select
            value={ordenacao}
            onChange={(e) => setOrdenacao(e.target.value as Ordenacao)}
            className="rounded-md border border-zinc-300 bg-white px-2 py-1 text-xs text-zinc-700"
          >
            {(Object.keys(ROTULOS_ORDENACAO) as Ordenacao[]).map((o) => (
              <option key={o} value={o}>
                {ROTULOS_ORDENACAO[o]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {visiveis.length === 0 ? (
        <p className="text-sm text-zinc-500">
          Nenhum registro com esse filtro.
        </p>
      ) : (
        <ul className="space-y-2">
          {visiveis.map((r) => (
            <li
              key={r.cnpj}
              className="flex items-center justify-between gap-3 rounded-md border border-zinc-200 bg-white px-4 py-3"
            >
              <Link
                href={`/empresa/${r.cnpj}`}
                className="flex-1 min-w-0 hover:opacity-80"
              >
                <p className="truncate text-sm font-semibold text-zinc-900">
                  {r.razaoSocial}
                </p>
                <p className="text-xs text-zinc-500 font-mono">
                  {formatarCnpj(r.cnpj)} · {formatarData(r.consultadoEm)}
                </p>
              </Link>

              <RiskBadge nivel={r.nivel} score={r.score} />

              <button
                onClick={() => dispatch(removerDoHistorico(r.cnpj))}
                className="rounded p-1 text-zinc-400 hover:bg-red-50 hover:text-red-600 transition"
                aria-label={`Remover ${r.razaoSocial}`}
                title="Remover"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
