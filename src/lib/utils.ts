import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const BDT_FORMATTER = new Intl.NumberFormat("en-BD", {
  maximumFractionDigits: 0,
});

/** Format a BDT amount, e.g. 25000 -> "৳25,000". */
export function formatBdt(amount: number): string {
  return `৳${BDT_FORMATTER.format(amount)}`;
}
