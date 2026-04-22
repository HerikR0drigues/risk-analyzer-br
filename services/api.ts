import type { Empresa } from "@/types/company";

const BRASIL_API_BASE = "https://brasilapi.com.br/api/cnpj/v1";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function sanitizarCnpj(cnpj: string): string {
  return cnpj.replace(/\D/g, "");
}

export function cnpjValido(cnpj: string): boolean {
  return sanitizarCnpj(cnpj).length === 14;
}

export async function buscarEmpresa(cnpj: string): Promise<Empresa> {
  const limpo = sanitizarCnpj(cnpj);

  if (!cnpjValido(limpo)) {
    throw new ApiError("CNPJ inválido: deve conter 14 dígitos");
  }

  const resposta = await fetch(`${BRASIL_API_BASE}/${limpo}`, {
    headers: { Accept: "application/json" },
  });

  if (resposta.status === 404) {
    throw new ApiError("CNPJ não encontrado na Receita Federal", 404);
  }

  if (!resposta.ok) {
    throw new ApiError(
      `Falha ao consultar BrasilAPI (status ${resposta.status})`,
      resposta.status,
    );
  }

  return (await resposta.json()) as Empresa;
}
