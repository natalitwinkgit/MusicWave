"use client";

import { useState } from "react";
import { useAccessibility } from "@/components/providers/accessibility-provider";

export function AccessibilityControls() {
  const {
    resetSettings,
    settings,
    toggleBlackAndWhite,
    toggleHighContrast,
    toggleLargeText,
  } = useAccessibility();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        aria-controls="accessibility-panel"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 text-sm font-medium text-white transition hover:bg-white/10"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <AccessibilityIcon />
        <span className="hidden sm:inline">Доступність</span>
      </button>

      {isOpen ? (
        <div
          aria-label="Налаштування доступності"
          className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[20rem] rounded-[1.75rem] border border-white/10 bg-slate-950/95 p-4 shadow-[0_30px_120px_-40px_rgba(56,189,248,0.45)] backdrop-blur-xl"
          id="accessibility-panel"
          role="dialog"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-300/80">
              Версія для читання
            </p>
            <h2 className="font-display text-2xl font-semibold text-white">
              Налаштування доступності
            </h2>
            <p className="text-sm leading-6 text-slate-300">
              Увімкніть зручніші режими для слабозорих: чорно-біле оформлення,
              більший текст і підвищений контраст.
            </p>
          </div>

          <div className="mt-4 space-y-3">
            <ToggleRow
              description="Прибирає кольори та робить сайт зручнішим для друку і спокійнішого перегляду."
              isActive={settings.isBlackAndWhite}
              label="Чорно-білий режим"
              onClick={toggleBlackAndWhite}
            />
            <ToggleRow
              description="Збільшує базовий розмір тексту на всіх сторінках."
              isActive={settings.isLargeText}
              label="Збільшений текст"
              onClick={toggleLargeText}
            />
            <ToggleRow
              description="Посилює контраст та прибирає зайвий декоративний фон."
              isActive={settings.isHighContrast}
              label="Підвищений контраст"
              onClick={toggleHighContrast}
            />
          </div>

          <button
            className="mt-4 inline-flex items-center justify-center rounded-full border border-sky-300/20 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-100 transition hover:bg-sky-400/20"
            onClick={resetSettings}
            type="button"
          >
            Скинути налаштування
          </button>
        </div>
      ) : null}
    </div>
  );
}

interface ToggleRowProps {
  label: string;
  description: string;
  isActive: boolean;
  onClick: () => void;
}

function ToggleRow({ label, description, isActive, onClick }: ToggleRowProps) {
  return (
    <button
      aria-pressed={isActive}
      className={`flex w-full items-start justify-between gap-4 rounded-[1.25rem] border px-4 py-3 text-left transition ${
        isActive
          ? "border-sky-300/30 bg-sky-400/10 text-white"
          : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
      }`}
      onClick={onClick}
      type="button"
    >
      <span className="min-w-0">
        <span className="block text-sm font-semibold">{label}</span>
        <span className="mt-1 block text-xs leading-5 text-slate-300">
          {description}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={`mt-1 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition ${
          isActive
            ? "border-sky-200/40 bg-sky-300/20 justify-end"
            : "border-white/10 bg-white/5 justify-start"
        }`}
      >
        <span className="mx-1 h-4 w-4 rounded-full bg-white" />
      </span>
    </button>
  );
}

function AccessibilityIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 4.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM6 9.5h12M12 9.5v10M8.5 19l3.5-5 3.5 5M9 12l3-2.5 3 2.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}
