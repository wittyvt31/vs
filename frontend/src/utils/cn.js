import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges class names with clsx and resolves Tailwind conflicts with tailwind-merge.
 * Use for conditional and composed className props.
 * @param {...import('clsx').ClassValue} inputs - Class names, arrays, or objects
 * @returns {string} Merged class string
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
