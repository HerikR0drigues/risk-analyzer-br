"use client";

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { consultarEmpresa } from "@/services/empresa.service";
import { cnpjValido } from "@/services/api";

export function SearchInput() {
  const dispatch = useAppDispatch();
  const carregando = useAppSelector((state) => state.company.carregando);

  const [cnpj, setCnpj] = useState("");

  const podeBuscar = cnpjValido(cnpj) && !carregando;

  async function aoSubmeter(e: React.FormEvent) {
    e.preventDefault();
    if (!podeBuscar) return;
    await consultarEmpresa(dispatch, cnpj);
  }

  return (
    <form onSubmit={aoSubmeter} className="flex gap-2 w-full max-w-xl">
      <input
        type="text"
        value={cnpj}
        onChange={(e) => setCnpj(e.target.value)}
        placeholder="Digite o CNPJ (14 dígitos)"
        className="flex-1 px-4 py-2 rounded-md border border-zinc-300 bg-white text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        disabled={carregando}
      />
      <button
        type="submit"
        disabled={!podeBuscar}
        className="px-6 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:bg-zinc-400 disabled:cursor-not-allowed transition"
      >
        {carregando ? "Buscando..." : "Buscar"}
      </button>
    </form>
  );
}
