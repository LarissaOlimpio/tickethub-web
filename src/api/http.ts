import type { z } from "zod";

export class ApiError extends Error {
  public readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = "ApiError";
  }
}

type ApiGetOptions = {
  params?: Record<string, string | number | undefined>;
  signal?: AbortSignal;
};

export async function apiGet<T>(
  path: string,
  schema: z.ZodType<T>,
  options: ApiGetOptions = {},
): Promise<T> {
  const base = import.meta.env.VITE_API_BASE_URL || "/api";
  const url = new URL(
    `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`,
    window.location.origin,
  );
  for (const [key, value] of Object.entries(options.params ?? {})) {
    if (value !== undefined && String(value) !== "")
      url.searchParams.set(key, String(value));
  }
  let response: Response;
  try {
    response = await fetch(url, { signal: options.signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError")
      throw error;
    throw new ApiError(
      0,
      error instanceof Error
        ? error.message
        : "Falha de conexão com o servidor.",
    );
  }
  const body = await response.text();
  let parsed: unknown = body;
  if (body) {
    try {
      parsed = JSON.parse(body) as unknown;
    } catch {
      /* plain text response */
    }
  }
  if (!response.ok) {
    const message =
      typeof parsed === "string"
        ? parsed
        : typeof parsed === "object" &&
            parsed !== null &&
            "message" in parsed &&
            typeof parsed.message === "string"
          ? parsed.message
          : `A API respondeu com status ${response.status}.`;
    throw new ApiError(response.status, message);
  }
  const result = schema.safeParse(parsed);
  if (!result.success)
    throw new ApiError(
      response.status,
      `Resposta inválida da API: ${result.error.message}`,
    );
  return result.data;
}
