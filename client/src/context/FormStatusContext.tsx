import { createContext, ReactNode, useContext, useMemo, useState } from "react";

type FormStatus = {
  message: string;
  setMessage: (value: string) => void;
};

const FormStatusContext = createContext<FormStatus | null>(null);

export function FormStatusProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const value = useMemo(() => ({ message, setMessage }), [message]);
  return <FormStatusContext.Provider value={value}>{children}</FormStatusContext.Provider>;
}

export function useFormStatus() {
  const context = useContext(FormStatusContext);
  if (!context) {
    throw new Error("useFormStatus must be used inside FormStatusProvider");
  }
  return context;
}
