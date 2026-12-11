import { useMutation } from "@tanstack/react-query";
import { requestPasswordReset } from "@/api/auth";
import { resetPassword } from "@/api/auth";

export function useRequestPasswordReset() {
  return useMutation({ mutationFn: requestPasswordReset });
}

export function useResetPassword() {
  return useMutation({ mutationFn: resetPassword });
}
