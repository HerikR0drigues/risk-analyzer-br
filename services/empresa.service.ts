import type { AppDispatch } from "@/store/store";
import { buscarEmpresa } from "@/services/api";
import { analisarRisco } from "@/utils/riskAnalyzer";
import {
  definirCarregando,
  definirErro,
  definirResultado,
  adicionarAoHistorico,
} from "@/store/companySlice";

/**
 * Orquestra a consulta de uma empresa:
 *   1. liga loading
 *   2. bate na BrasilAPI
 *   3. calcula o risco
 *   4. salva resultado no store
 *   5. adiciona no histórico
 *   6. se falhar, grava o erro
 *
 * O componente só chama essa função — não sabe de API, store ou loading.
 */
export async function consultarEmpresa(
  dispatch: AppDispatch,
  cnpj: string,
): Promise<void> {
  dispatch(definirCarregando(true));

  try {
    const empresa = await buscarEmpresa(cnpj);
    const analise = analisarRisco(empresa);

    dispatch(definirResultado({ empresa, analise }));
    dispatch(
      adicionarAoHistorico({
        cnpj: empresa.cnpj,
        razaoSocial: empresa.razao_social,
        nivel: analise.nivel,
        score: analise.score,
        consultadoEm: new Date().toISOString(),
      }),
    );
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Erro desconhecido";
    dispatch(definirErro(msg));
  }
}
