"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { consultarEmpresa } from "@/services/empresa.service";
import { CompanyCard } from "@/components/CompanyCard";

export function EmpresaDetalhe({ cnpj }: { cnpj: string }) {
  const dispatch = useAppDispatch();
  const { empresaAtual, analiseAtual, carregando, erro } = useAppSelector(
    (s) => s.company,
  );

  useEffect(() => {
    consultarEmpresa(dispatch, cnpj);
  }, [dispatch, cnpj]);

  const mostrarCard =
    empresaAtual &&
    analiseAtual &&
    !carregando &&
    empresaAtual.cnpj.replace(/\D/g, "") === cnpj.replace(/\D/g, "");

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-12">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
        <Link
          href="/"
          className="self-start text-sm text-zinc-600 hover:text-zinc-900"
        >
          ← Voltar
        </Link>

        {carregando && (
          <p className="text-sm text-zinc-500">Consultando BrasilAPI…</p>
        )}

        {erro && (
          <div className="w-full max-w-xl rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {erro}
          </div>
        )}

        {mostrarCard && (
          <CompanyCard empresa={empresaAtual} analise={analiseAtual} />
        )}
      </div>
    </main>
  );
}
