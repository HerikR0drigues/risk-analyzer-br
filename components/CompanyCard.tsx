import type { Empresa, AnaliseRisco } from "@/types/company";
import { RiskBadge } from "./RiskBadge";

interface CompanyCardProps {
  empresa: Empresa;
  analise: AnaliseRisco;
}

function formatarCapital(valor: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

function formatarData(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("pt-BR");
}

function formatarCnpj(cnpj: string): string {
  const d = cnpj.replace(/\D/g, "").padStart(14, "0");
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12, 14)}`;
}

export function CompanyCard({ empresa, analise }: CompanyCardProps) {
  return (
    <article className="w-full max-w-xl rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
      <header className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900">
            {empresa.razao_social}
          </h2>
          {empresa.nome_fantasia && (
            <p className="text-sm text-zinc-600">{empresa.nome_fantasia}</p>
          )}
          <p className="text-xs font-mono text-zinc-500 mt-1">
            {formatarCnpj(empresa.cnpj)}
          </p>
        </div>
        <RiskBadge nivel={analise.nivel} score={analise.score} />
      </header>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        <div>
          <dt className="text-zinc-500">Situação cadastral</dt>
          <dd className="font-medium text-zinc-900">
            {empresa.descricao_situacao_cadastral}
          </dd>
        </div>
        <div>
          <dt className="text-zinc-500">Data de abertura</dt>
          <dd className="font-medium text-zinc-900">
            {formatarData(empresa.data_inicio_atividade)}
          </dd>
        </div>
        <div>
          <dt className="text-zinc-500">Localização</dt>
          <dd className="font-medium text-zinc-900">
            {empresa.municipio}/{empresa.uf}
          </dd>
        </div>
        <div>
          <dt className="text-zinc-500">Capital social</dt>
          <dd className="font-medium text-zinc-900">
            {formatarCapital(empresa.capital_social ?? 0)}
          </dd>
        </div>
      </dl>

      <div className="mt-5 pt-4 border-t border-zinc-200">
        <h3 className="text-sm font-semibold text-zinc-700 mb-2">
          Fatores analisados
        </h3>
        <ul className="space-y-1 text-sm text-zinc-700 list-disc list-inside">
          {analise.motivos.map((motivo, i) => (
            <li key={i}>{motivo}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
