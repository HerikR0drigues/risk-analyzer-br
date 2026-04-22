"use client";

import { SearchInput } from "@/components/SearchInput";
import { CompanyCard } from "@/components/CompanyCard";
import { HistoryList } from "@/components/HistoryList";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { limparResultado } from "@/store/companySlice";

export default function Home() {
  const dispatch = useAppDispatch();
  const { empresaAtual, analiseAtual, carregando, erro } = useAppSelector(
    (state) => state.company,
  );

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-12">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-zinc-900 sm:text-4xl">
            Risk Analyzer BR
          </h1>
          <p className="mt-2 text-sm text-zinc-600">
            Consulte um CNPJ e veja uma análise de risco baseada em dados
            públicos
          </p>
        </header>

        <SearchInput />

        {erro && (
          <div className="w-full max-w-xl rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {erro}
          </div>
        )}

        {carregando && (
          <p className="text-sm text-zinc-500">Consultando BrasilAPI…</p>
        )}

        {empresaAtual && analiseAtual && !carregando && (
          <>
            <CompanyCard empresa={empresaAtual} analise={analiseAtual} />
            <button
              onClick={() => dispatch(limparResultado())}
              className="text-xs text-zinc-600 underline hover:text-zinc-900"
            >
              Limpar resultado
            </button>
          </>
        )}

        <HistoryList />
      </div>
    </main>
  );
}
