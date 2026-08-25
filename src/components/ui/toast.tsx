import type { ReactNode } from "react";
import { useToastStore } from "../../store/useToastStore";
import { cn } from "../../lib/utils";

export function ToastProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function ToastViewport() {
  const { toasts, dismiss } = useToastStore();
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-80 flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          onClick={() => dismiss(t.id)}
          className={cn(
            "pointer-events-auto cursor-pointer rounded-xl border p-4 text-sm shadow-lg",
            t.variant === "error"
              ? "border-rose-200 bg-rose-50 text-rose-800"
              : t.variant === "info"
                ? "border-sky-200 bg-sky-50 text-sky-800"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
          )}
        >
          <p className="font-medium">{t.title}</p>
          {t.description && <p className="mt-0.5 text-xs opacity-80">{t.description}</p>}
        </div>
      ))}
    </div>
  );
}