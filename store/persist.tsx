"use client";

import { useEffect } from "react";
import { store } from "./store";
import {
  carregarHistorico,
  type RegistroHistorico,
} from "./companySlice";

const STORAGE_KEY = "risk-analyzer:historico";

function lerDoStorage(): RegistroHistorico[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RegistroHistorico[]) : [];
  } catch {
    return [];
  }
}

function salvarNoStorage(historico: RegistroHistorico[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(historico));
  } catch {
    // storage cheio ou bloqueado - silenciosamente ignora
  }
}

export function PersistHistorico() {
  useEffect(() => {
    const inicial = lerDoStorage();
    if (inicial.length > 0) {
      store.dispatch(carregarHistorico(inicial));
    }

    let anterior = store.getState().company.historico;
    const unsubscribe = store.subscribe(() => {
      const atual = store.getState().company.historico;
      if (atual !== anterior) {
        anterior = atual;
        salvarNoStorage(atual);
      }
    });

    return () => unsubscribe();
  }, []);

  return null;
}
