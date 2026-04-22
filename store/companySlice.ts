import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Empresa, AnaliseRisco } from "@/types/company";

export interface RegistroHistorico {
  cnpj: string;
  razaoSocial: string;
  nivel: AnaliseRisco["nivel"];
  score: number;
  consultadoEm: string;
}

interface CompanyState {
  empresaAtual: Empresa | null;
  analiseAtual: AnaliseRisco | null;
  carregando: boolean;
  erro: string | null;
  historico: RegistroHistorico[];
}

const estadoInicial: CompanyState = {
  empresaAtual: null,
  analiseAtual: null,
  carregando: false,
  erro: null,
  historico: [],
};

const companySlice = createSlice({
  name: "company",
  initialState: estadoInicial,
  reducers: {
    definirCarregando: (state, action: PayloadAction<boolean>) => {
      state.carregando = action.payload;
      if (action.payload) state.erro = null;
    },

    definirErro: (state, action: PayloadAction<string>) => {
      state.erro = action.payload;
      state.carregando = false;
      state.empresaAtual = null;
      state.analiseAtual = null;
    },

    definirResultado: (
      state,
      action: PayloadAction<{ empresa: Empresa; analise: AnaliseRisco }>,
    ) => {
      state.empresaAtual = action.payload.empresa;
      state.analiseAtual = action.payload.analise;
      state.carregando = false;
      state.erro = null;
    },

    adicionarAoHistorico: (state, action: PayloadAction<RegistroHistorico>) => {
      state.historico = [
        action.payload,
        ...state.historico.filter((r) => r.cnpj !== action.payload.cnpj),
      ];
    },

    removerDoHistorico: (state, action: PayloadAction<string>) => {
      state.historico = state.historico.filter(
        (r) => r.cnpj !== action.payload,
      );
    },

    limparHistorico: (state) => {
      state.historico = [];
    },

    carregarHistorico: (state, action: PayloadAction<RegistroHistorico[]>) => {
      state.historico = action.payload;
    },

    limparResultado: (state) => {
      state.empresaAtual = null;
      state.analiseAtual = null;
      state.erro = null;
    },
  },
});

export const {
  definirCarregando,
  definirErro,
  definirResultado,
  adicionarAoHistorico,
  removerDoHistorico,
  limparHistorico,
  carregarHistorico,
  limparResultado,
} = companySlice.actions;

export default companySlice.reducer;
