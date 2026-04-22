"use client";

import { Provider } from "react-redux";
import { store } from "./store";
import { PersistHistorico } from "./persist";

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistHistorico />
      {children}
    </Provider>
  );
}
