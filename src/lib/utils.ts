import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function collapseWhitespace(text: string): string {
  return text.replace(/\s+/g, " ").trim()
}
