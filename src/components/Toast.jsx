import { createContext, useCallback, useContext, useMemo, useState } from "react";

/** @type {import("react").Context<(message: string, tone?: string) => void>} */
const ToastContext = createContext(() => {});

export function useToast() {
  return useContext(ToastContext);
}

/** @param {{ children: import("react").ReactNode }} props */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState(/** @type {{ id: number, message: string, tone: string }[]} */ ([]));

  const push = useCallback((message, tone = "success") => {
    const id = Date.now() + Math.random();
    setToasts((current) => [...current.slice(-3), { id, message, tone }]);
    setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3200);
  }, []);

  const value = useMemo(() => push, [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-stack" aria-live="polite" aria-relevant="additions">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.tone}`} role="status">
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
