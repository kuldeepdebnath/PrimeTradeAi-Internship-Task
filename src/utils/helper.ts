import { Decimal } from "../../generated/prisma/runtime/client";

function serialize(obj: any): any {
  if (typeof obj === "bigint") {
    return obj.toString();
  }
  if (obj instanceof Date) {
    return obj.toISOString(); // or .toLocaleString() if you prefer
  }
  if (Array.isArray(obj)) {
    return obj.map(serialize);
  }
  if (obj && typeof obj === "object") {
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [k, serialize(v)])
    );
  }
  return obj;
}

export function createJsonResponse<T>(
  success: boolean = true,
  message: string = "Success",
  data: T | null = null
) {
  return {
    success,
    message,
    data: serialize(data),
  };
}

export function omit<T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> {
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => !keys.includes(key as K))
  ) as Omit<T, K>;
}

export function pick<T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Pick<T, K> {
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => keys.includes(key as K))
  ) as Pick<T, K>;
}

export function normalizeSlug(slug: string): string {
  if (!slug) return "";
  slug = slug.trim();
  let rest = slug.replace(/\s+/g, "-");
  rest = rest.replace(/[^a-z-]/gi, "");
  return rest.toLowerCase();
}

export function convertDecimal(value: any): number {
  if (value instanceof Decimal) {
    return value.toNumber();
  }
  if (typeof value === "object" && "d" in value && Array.isArray(value.d)) {
    return value.d[0];
  }
  if (typeof value === "number") {
    return value;
  }
  if (typeof value === "string") {
    const parsed = parseFloat(value);
    return isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

export function sanitizeFileName(fileName: string): string {
  const extIndex = fileName.lastIndexOf(".");
  const name = extIndex !== -1 ? fileName.substring(0, extIndex) : fileName;
  const ext = extIndex !== -1 ? fileName.substring(extIndex) : "";

  const sanitized = name.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9_-]/g, "-");

  return sanitized + ext;
}

export function slugify(input: string) {
  return input
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 5);
}