import type { Empresa, AnaliseRisco, NivelRisco } from "@/types/company";

const CAPITAL_SOCIAL_BAIXO = 10_000;
const MS_POR_ANO = 1000 * 60 * 60 * 24 * 365.25;

function anosDesde(dataIso: string): number {
  const inicio = new Date(dataIso).getTime();
  if (Number.isNaN(inicio)) return Number.POSITIVE_INFINITY;
  return (Date.now() - inicio) / MS_POR_ANO;
}

export function analisarRisco(empresa: Empresa): AnaliseRisco {
  const motivos: string[] = [];
  let score = 100;

  const ativa = empresa.descricao_situacao_cadastral?.toUpperCase() === "ATIVA";
  if (!ativa) {
    motivos.push(
      `Situação cadastral: ${empresa.descricao_situacao_cadastral || "desconhecida"}`,
    );
    score -= 50;
  }

  const anos = anosDesde(empresa.data_inicio_atividade);
  if (anos < 1) {
    motivos.push("Empresa com menos de 1 ano de atividade");
    score -= 25;
  } else if (anos < 3) {
    motivos.push("Empresa com menos de 3 anos de atividade");
    score -= 10;
  }

  if ((empresa.capital_social ?? 0) < CAPITAL_SOCIAL_BAIXO) {
    const formatado = (empresa.capital_social ?? 0).toLocaleString("pt-BR");
    motivos.push(`Capital social baixo (R$ ${formatado})`);
    score -= 15;
  }

  if (!empresa.qsa || empresa.qsa.length === 0) {
    motivos.push("Nenhum sócio listado no QSA");
    score -= 20;
  }

  score = Math.max(0, Math.min(100, score));

  let nivel: NivelRisco;
  if (score >= 75) nivel = "baixo";
  else if (score >= 45) nivel = "medio";
  else nivel = "alto";

  if (motivos.length === 0) {
    motivos.push("Nenhum fator de risco identificado");
  }

  return { nivel, score, motivos };
}
