import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type Lenis from "lenis";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(0)}K`;
  return num.toString();
}

interface CustomWindow extends Window {
  __lenis?: Lenis;
}

export function scrollToSection(id: string, type?: "creator" | "brand") {
  // Dispatch custom event so the form component picks up the type
  if (type && typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("formTypeChange", { detail: { type } }));
  }

  if (typeof window !== "undefined") {
    const customWindow = window as unknown as CustomWindow;
    if (customWindow.__lenis) {
      customWindow.__lenis.scrollTo(`#${id}`);
      return;
    }
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
