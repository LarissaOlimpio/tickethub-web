import type { z } from "zod";
import { getAccessToken, clearSession } from "@/features/auth/lib/sessionStore";
import { problemSchema } from "./schemas";

export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly fieldErrors?: Record<string, string>;
  constructor(
    status: number,
    message: string,
    code?: string,
    fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
    this.name = "ApiError";
  }
}
type Options = {
  params?: Record<string, string | number | undefined>;
  signal?: AbortSignal;
  auth?: boolean;
};
async function request<T>(
  method: string,
  path: string,
  schema: z.ZodType<T> | null,
  body?: unknown,
  options: Options = {},
): Promise<T | void> {
  const base = import.meta.env.VITE_API_BASE_URL || "/api";
  const url = new URL(
    `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`,
    window.location.origin,
  );
  for (const [key, value] of Object.entries(options.params ?? {}))
    if (value !== undefined && String(value) !== "")
      url.searchParams.set(key, String(value));
  const headers = new Headers();
  if (body !== undefined) headers.set("Content-Type", "application/json");
  if (options.auth) {
    const token = getAccessToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }
  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: options.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError")
      throw error;
    throw new ApiError(0, "Network error");
  }
  const text = await response.text();
  let payload: unknown = undefined;
  if (text) {
    try {
      payload = JSON.parse(text) as unknown;
    } catch {
      payload = text;
    }
  }
  if (!response.ok) {
    if (options.auth && response.status === 401) clearSession();
    const parsed = problemSchema.safeParse(payload);
    throw new ApiError(
      response.status,
      "",
      parsed.success ? parsed.data.code : undefined,
      parsed.success ? parsed.data.errors : undefined,
    );
  }
  if (response.status === 204 || schema === null) return;
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    if (import.meta.env.DEV)
      console.error(
        "Invalid API response",
        parsed.error.issues.map(({ path, message }) => ({ path, message })),
      );
    throw new ApiError(
      response.status,
      "Invalid API response",
      "INVALID_RESPONSE",
    );
  }
  return parsed.data;
}
export function apiGet<T>(
  path: string,
  schema: z.ZodType<T>,
  options: Options = {},
): Promise<T> {
  return request("GET", path, schema, undefined, options) as Promise<T>;
}
export function apiPost<T>(
  path: string,
  body: unknown,
  schema: z.ZodType<T> | null,
  options: Options = {},
): Promise<T | void> {
  return request("POST", path, schema, body, options);
}
export function apiPut<T>(
  path: string,
  body: unknown,
  schema: z.ZodType<T> | null,
  options: Options = {},
): Promise<T | void> {
  return request("PUT", path, schema, body, options);
}
export function apiPatch<T>(
  path: string,
  body: unknown,
  schema: z.ZodType<T> | null,
  options: Options = {},
): Promise<T | void> {
  return request("PATCH", path, schema, body, options);
}
