import { useMutation } from "@tanstack/react-query";
import { requestOrganization } from "@/api/organizations";

export function useRequestOrganization() {
  return useMutation({ mutationFn: requestOrganization });
}
