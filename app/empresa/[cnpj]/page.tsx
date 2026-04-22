import { EmpresaDetalhe } from "./EmpresaDetalhe";

export default async function EmpresaPage({
  params,
}: {
  params: Promise<{ cnpj: string }>;
}) {
  const { cnpj } = await params;
  return <EmpresaDetalhe cnpj={cnpj} />;
}
