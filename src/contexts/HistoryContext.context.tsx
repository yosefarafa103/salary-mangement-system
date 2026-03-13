import {
  createContext,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { Substraction } from "../types";

type HistoryContext = Substraction[];

export const HistoryContext = createContext<{
  setValue: Dispatch<SetStateAction<HistoryContext>>;
  value: HistoryContext;
} | null>(null);
export default function HistoryContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [value, setValue] = useState<HistoryContext>([]);
  return (
    <HistoryContext.Provider value={{ value, setValue }}>
      {children}
    </HistoryContext.Provider>
  );
}
