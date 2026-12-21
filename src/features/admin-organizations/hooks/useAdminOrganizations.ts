import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiError } from "@/api/http";
import { approveOrganization, getAdminOrganization, getAdminOrganizationEvents, getAdminOrganizations, rejectOrganization, resendOrganizationInvitation, type OrganizationFilters } from "@/api/admin-organizations";

export const adminOrganizationsKey = ["admin-organizations"] as const;
export const adminOrganizationKey = (id: string) => ["admin-organization", id] as const;
export const adminOrganizationEventsKey = (id: string) => ["admin-organization-events", id] as const;
const retryTransient = (count: number, error: Error) => count < 2 && (!(error instanceof ApiError) || error.status === 0 || error.status >= 500);
export function useAdminOrganizations(filters: OrganizationFilters) { return useQuery({ queryKey: [...adminOrganizationsKey, filters], queryFn: ({ signal }) => getAdminOrganizations(filters, signal), placeholderData: keepPreviousData, retry: retryTransient }); }
export function useAdminOrganization(id: string) { return useQuery({ queryKey: adminOrganizationKey(id), queryFn: ({ signal }) => getAdminOrganization(id, signal), enabled: Boolean(id), retry: retryTransient }); }
export function useAdminOrganizationEvents(id: string, page: number) { return useQuery({ queryKey: [...adminOrganizationEventsKey(id), page], queryFn: ({ signal }) => getAdminOrganizationEvents(id, page, signal), enabled: Boolean(id), placeholderData: keepPreviousData, retry: retryTransient }); }
function useOrganizationMutation<T>(mutationFn: (input: T) => Promise<unknown>, getId: (input: T) => string) { const client = useQueryClient(); return useMutation({ mutationFn, onSuccess: async (_data, input) => { const id = getId(input); await Promise.all([client.invalidateQueries({ queryKey: adminOrganizationsKey }), client.invalidateQueries({ queryKey: adminOrganizationKey(id) }), client.invalidateQueries({ queryKey: adminOrganizationEventsKey(id) })]); } }); }
export function useApproveOrganization() { return useOrganizationMutation((id: string) => approveOrganization(id), (id) => id); }
export function useRejectOrganization() { return useOrganizationMutation(({ id, reason }: { id: string; reason?: string }) => rejectOrganization(id, reason), (input) => input.id); }
export function useResendInvitation() { return useOrganizationMutation((id: string) => resendOrganizationInvitation(id), (id) => id); }
