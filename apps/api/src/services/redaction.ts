import { z } from "zod";

export function redactPII(text: string): string {
  const patterns = [
    /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
    /\+?\d[\d\s\-]{6,}\d/g,
    /@[A-Za-z0-9_]+/g
  ];
  return patterns.reduce((acc, re) => acc.replace(re, "[REDACTED]"), text);
}

export function redactMessages<T extends { text: string }>(msgs: T[]): T[] {
  return msgs.map(m => ({ ...m, text: redactPII(m.text) }));
}
