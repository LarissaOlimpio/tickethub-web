import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { acceptInvitation, previewInvitation } from "@/api/auth";
import { setSession } from "../lib/sessionStore";

export function usePreviewInvitation(token: string | undefined) {
  return useQuery({ queryKey: ["auth", "invitation", "preview", token], queryFn: () => previewInvitation(token!), enabled: Boolean(token), retry: false, refetchOnWindowFocus: false });
}

export function useAcceptInvitation() {
  const client = useQueryClient();
  return useMutation({ mutationFn: acceptInvitation, onSuccess: (session) => { setSession(session); client.removeQueries({ queryKey: ["auth"] }); } });
}
