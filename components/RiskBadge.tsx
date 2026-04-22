import type { NivelRisco } from "@/types/company";

interface RiskBadgeProps {
  nivel: NivelRisco;
  score: number;
}

const ESTILOS: Record<NivelRisco, { bg: string; label: string }> = {
  baixo: {
    bg: "bg-green-100 text-green-800 border-green-300",
    label: "Baixo risco",
  },
  medio: {
    bg: "bg-yellow-100 text-yellow-800 border-yellow-300",
    label: "Médio risco",
  },
  alto: {
    bg: "bg-red-100 text-red-800 border-red-300",
    label: "Alto risco",
  },
};

export function RiskBadge({ nivel, score }: RiskBadgeProps) {
  const estilo = ESTILOS[nivel];

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-semibold ${estilo.bg}`}
    >
      <span>{estilo.label}</span>
      <span className="text-xs font-mono opacity-75">{score}/100</span>
    </div>
  );
}
