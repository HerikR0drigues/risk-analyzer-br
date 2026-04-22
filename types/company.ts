// Situação cadastral que a BrasilAPI retorna
export type SituacaoCadastral =
  | "ATIVA"
  | "BAIXADA"
  | "INAPTA"
  | "SUSPENSA"
  | "NULA";

// Um sócio dentro do QSA (Quadro Societário)
export interface Socio {
  nome_socio: string;
  qualificacao_socio?: string;
  cpf_cnpj_socio?: string;
  data_entrada_sociedade?: string;
}

// Resposta completa da BrasilAPI (campos relevantes para a análise de risco)
export interface Empresa {
  cnpj: string;
  razao_social: string;
  nome_fantasia: string;
  descricao_situacao_cadastral: string;
  data_inicio_atividade: string;
  municipio: string;
  uf: string;
  capital_social: number;
  qsa: Socio[];
}

// Nível de risco
export type NivelRisco = "baixo" | "medio" | "alto";

// Resultado completo da análise de risco
export interface AnaliseRisco {
  nivel: NivelRisco;
  score: number;
  motivos: string[];
}
