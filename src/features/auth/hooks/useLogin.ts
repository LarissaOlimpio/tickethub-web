import { useMutation } from "@tanstack/react-query";
import { login } from "@/api/auth";
import { setSession } from "../lib/sessionStore";

export function useLogin() {
  return useMutation({ mutationFn: login, onSuccess: setSession });
}
