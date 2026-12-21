import { z } from "zod";
import { apiGet, apiPost } from "./http";

export const organizationStatusSchema = z.enum(["PENDING", "APPROVED", "REJECTED"]);
const summarySchema = z.object({ id: z.string(), name: z.string(), status: organizationStatusSchema, contactName: z.string(), contactEmail: z.string(), createdAt: z.string(), reviewedAt: z.string().optional(), eventsCount: z.number(), upcomingEventsCount: z.number(), organizersCount: z.number() });
const detailSchema = summarySchema.extend({ rejectionReason: z.string().optional(), organizers: z.array(z.object({ id: z.string(), name: z.string(), email: z.string() })), invitation: z.object({ email: z.string(), expiresAt: z.string(), status: z.string() }).optional() });
const pageSchema = <T extends z.ZodType>(item: T) => z.object({ items: z.array(item), page: z.number(), size: z.number(), totalElements: z.number(), totalPages: z.number(), last: z.boolean() });
const organizationsSchema = pageSchema(summarySchema);
const eventsSchema = pageSchema(z.object({ id: z.string(), slug: z.string(), title: z.string(), category: z.enum(["MUSIC", "TECHNOLOGY", "PARTY", "FOOD"]), remote: z.boolean(), city: z.string(), startsAt: z.string(), status: z.enum(["UPCOMING", "FINISHED"]), publicationStatus: z.enum(["DRAFT", "PUBLISHED"]) }));
export type OrganizationStatus = z.infer<typeof organizationStatusSchema>;
export type OrganizationSummary = z.infer<typeof summarySchema>;
export type OrganizationDetail = z.infer<typeof detailSchema>;
export type OrganizationFilters = { status?: OrganizationStatus; q?: string; page: number; size?: number };
export type AdminOrganizationEvent = z.infer<typeof eventsSchema>["items"][number];
export type AdminOrganizationPage<T> = { items: T[]; page: number; size: number; totalElements: number; totalPages: number; last: boolean };
export function getAdminOrganizations(filters: OrganizationFilters, signal?: AbortSignal) { return apiGet("admin/organizations", organizationsSchema, { auth: true, signal, params: filters }); }
export function getAdminOrganization(id: string, signal?: AbortSignal) { return apiGet(`admin/organizations/${encodeURIComponent(id)}`, detailSchema, { auth: true, signal }); }
export function getAdminOrganizationEvents(id: string, page: number, signal?: AbortSignal) { return apiGet(`admin/organizations/${encodeURIComponent(id)}/events`, eventsSchema, { auth: true, signal, params: { page, size: 10 } }); }
export function approveOrganization(id: string) { return apiPost(`admin/organizations/${encodeURIComponent(id)}/approve`, undefined, summarySchema, { auth: true }); }
export function rejectOrganization(id: string, reason?: string) { return apiPost(`admin/organizations/${encodeURIComponent(id)}/reject`, reason ? { reason } : {}, summarySchema, { auth: true }); }
export function resendOrganizationInvitation(id: string) { return apiPost(`admin/organizations/${encodeURIComponent(id)}/invitations/resend`, undefined, null, { auth: true }); }
