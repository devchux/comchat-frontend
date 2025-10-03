import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ls from "localstorage-slim";

if (typeof window !== "undefined") ls.config.storage = sessionStorage;

export const setLS = (key: string, value: unknown) => {
  return ls.set(key, value, { encrypt: true });
};

export const getLS = <T>(key: string): T => {
  return ls.get(key, { decrypt: true }) as T;
};

export const removeLS = (key: string) => {
  return ls.remove(key);
};

export const clearLS = () => {
  return ls.clear();
};

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const capitalize = (value: string) => {
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
};

export const shortenName = (firstName: string, lastName: string) => {
  return `${capitalize(firstName)} ${capitalize(lastName)[0]}.`;
};

export const nameAcronym = (firstName: string, lastName: string) => {
  return `${capitalize(firstName)[0]}${capitalize(lastName)[0]}`;
};

export const getBadgeStatus = (type: string) => {
  switch (type) {
    case "pending":
      return "outline";
    case "suspended":
      return "destructive";
    case "unverified":
      return "secondary";
    default:
      return "default";
  }
};

export const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
  });
