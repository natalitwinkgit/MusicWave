"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { ACCESSIBILITY_STORAGE_KEY } from "@/lib/constants";

interface AccessibilitySettings {
  isBlackAndWhite: boolean;
  isLargeText: boolean;
  isHighContrast: boolean;
}

interface AccessibilityContextValue {
  settings: AccessibilitySettings;
  toggleBlackAndWhite: () => void;
  toggleLargeText: () => void;
  toggleHighContrast: () => void;
  resetSettings: () => void;
}

const DEFAULT_SETTINGS: AccessibilitySettings = {
  isBlackAndWhite: false,
  isLargeText: false,
  isHighContrast: false,
};

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function AccessibilityProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, setSettings] = useState(readAccessibilitySettings);

  useEffect(() => {
    applyAccessibilitySettings(settings);
    writeAccessibilitySettings(settings);
  }, [settings]);

  const value: AccessibilityContextValue = {
    settings,
    toggleBlackAndWhite: () =>
      setSettings((current) => ({
        ...current,
        isBlackAndWhite: !current.isBlackAndWhite,
      })),
    toggleLargeText: () =>
      setSettings((current) => ({
        ...current,
        isLargeText: !current.isLargeText,
      })),
    toggleHighContrast: () =>
      setSettings((current) => ({
        ...current,
        isHighContrast: !current.isHighContrast,
      })),
    resetSettings: () => setSettings(DEFAULT_SETTINGS),
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);

  if (!context) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider");
  }

  return context;
}

function readAccessibilitySettings(): AccessibilitySettings {
  if (typeof window === "undefined") {
    return DEFAULT_SETTINGS;
  }

  try {
    const rawValue = window.localStorage.getItem(ACCESSIBILITY_STORAGE_KEY);

    if (!rawValue) {
      return DEFAULT_SETTINGS;
    }

    const parsed = JSON.parse(rawValue) as Partial<AccessibilitySettings>;

    return {
      isBlackAndWhite: Boolean(parsed.isBlackAndWhite),
      isLargeText: Boolean(parsed.isLargeText),
      isHighContrast: Boolean(parsed.isHighContrast),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function writeAccessibilitySettings(settings: AccessibilitySettings) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(ACCESSIBILITY_STORAGE_KEY, JSON.stringify(settings));
}

function applyAccessibilitySettings(settings: AccessibilitySettings) {
  if (typeof document === "undefined") {
    return;
  }

  const root = document.documentElement;

  root.dataset.accessibilityTheme = settings.isBlackAndWhite ? "bw" : "default";
  root.dataset.accessibilityText = settings.isLargeText ? "large" : "default";
  root.dataset.accessibilityContrast = settings.isHighContrast ? "high" : "default";
}
