import { ApiError } from "@/api/http";
export function getErrorMessage(error: unknown): string {
  const apiError =
    error instanceof ApiError ||
    (typeof error === "object" && error !== null && "status" in error)
      ? (error as { status: number; code?: string })
      : undefined;
  if (!apiError) return "Algo deu errado. Tente novamente.";
  switch (apiError.code) {
    case "INVALID_CREDENTIALS":
      return "E-mail ou senha incorretos";
    case "EMAIL_ALREADY_EXISTS":
      return "Já existe uma conta com este e-mail";
    case "INVALID_TOKEN":
      return "Este link é inválido ou expirou";
    case "UNAUTHORIZED":
      return "Sua sessão expirou. Entre novamente.";
    case "VALIDATION_ERROR":
      return "Verifique os dados informados";
    case "INTERNAL_ERROR":
      return "Ocorreu um erro inesperado. Tente novamente em instantes.";
  }
  if (apiError.status === 400) return "Este link é inválido ou expirou";
  if (apiError.status === 0)
    return "Não foi possível conectar ao servidor. Tente novamente.";
  if (apiError.status >= 500)
    return "Ocorreu um erro inesperado. Tente novamente em instantes.";
  return "Algo deu errado. Tente novamente.";
}
