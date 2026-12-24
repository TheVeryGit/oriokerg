"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "oriokerg-cookie-consent";

/**
 * Информирующая плашка о cookie/Яндекс.Метрике (152-ФЗ).
 * Показывается один раз, выбор запоминается в localStorage.
 * Рендерится только после маунта — без рассинхрона гидрации.
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const notice = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      /* localStorage недоступен — просто не показываем */
    }
  }, []);

  // Keep the mobile contact action above the notice even when text wraps.
  useEffect(() => {
    const element = notice.current;
    if (!element) return;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--cookie-height", `${element.offsetHeight}px`);
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => {
      observer.disconnect();
      root.style.removeProperty("--cookie-height");
    };
  }, [visible]);

  if (!visible) return null;

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* игнорируем */
    }
    setVisible(false);
  };

  return (
    <div ref={notice} className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 sm:inset-x-4 sm:bottom-4">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-lg border border-border bg-card p-3 shadow-lift sm:gap-4 sm:p-4">
        <p className="text-xs leading-4 text-muted sm:text-sm">
          Используем cookie и Яндекс Метрику для аналитики.{" "}
          <Link
            href="/privacy"
            className="text-accent underline underline-offset-2"
          >
            Политика конфиденциальности
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={accept}
          className="min-h-11 shrink-0 rounded-full bg-gradient-to-br from-accent to-accent-strong px-4 py-2.5 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5"
        >
          Принять
        </button>
      </div>
    </div>
  );
}
