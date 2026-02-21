import { SupportedLanguages } from '../../config/supported-languages.js';

/**
 * Yield control to the event loop so spinners/progress can render.
 * Call periodically in hot loops to prevent UI freezes.
 */
export const yieldToEventLoop = (): Promise<void> => new Promise(resolve => setImmediate(resolve));

/**
 * Map file extension to SupportedLanguage enum
 */
export const getLanguageFromFilename = (filename: string): SupportedLanguages | null => {
  const lower = filename.toLowerCase();

  // TypeScript (including TSX, MTS, CTS)
  if (lower.endsWith('.tsx')) return SupportedLanguages.TypeScript;
  if (lower.endsWith('.ts')) return SupportedLanguages.TypeScript;
  if (lower.endsWith('.mts')) return SupportedLanguages.TypeScript;
  if (lower.endsWith('.cts')) return SupportedLanguages.TypeScript;

  // JavaScript (including JSX, MJS, CJS)
  if (lower.endsWith('.jsx')) return SupportedLanguages.JavaScript;
  if (lower.endsWith('.js')) return SupportedLanguages.JavaScript;
  if (lower.endsWith('.mjs')) return SupportedLanguages.JavaScript;
  if (lower.endsWith('.cjs')) return SupportedLanguages.JavaScript;

  // Python
  if (lower.endsWith('.py')) return SupportedLanguages.Python;

  // Java
  if (lower.endsWith('.java')) return SupportedLanguages.Java;

  // C (source and headers)
  if (lower.endsWith('.c') || lower.endsWith('.h')) return SupportedLanguages.C;

  // C++ (all common extensions)
  if (lower.endsWith('.cpp') || lower.endsWith('.cc') || lower.endsWith('.cxx') ||
      lower.endsWith('.hpp') || lower.endsWith('.hxx') || lower.endsWith('.hh')) return SupportedLanguages.CPlusPlus;

  // C#
  if (lower.endsWith('.cs')) return SupportedLanguages.CSharp;

  // Go
  if (lower.endsWith('.go')) return SupportedLanguages.Go;

  // Rust
  if (lower.endsWith('.rs')) return SupportedLanguages.Rust;

  return null;
};

