const authApi =
  import.meta.env.VITE_USE_MOCKS === "true"
    ? await import("./auth.mock")
    : await import("./auth.http");
export const { login, register, requestPasswordReset, resetPassword, getMe } =
  authApi;
