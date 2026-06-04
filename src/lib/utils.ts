import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

export function formatChange(val: number, type: 'percent' | 'absolute' = 'percent'): string {
  const prefix = val > 0 ? '+' : '';
  const suffix = type === 'percent' ? '%' : '';
  return `${prefix}${val}${suffix}`;
}
