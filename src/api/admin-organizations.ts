import { z } from "zod";
import { apiGet, apiPost } from "./http";

export const organizationStatusSchema = z.enum(["PENDING", "APPROVED", "REJECTED"]);
export const organizationSummarySchema = z.object({ id: z.string(), name: z.string(), status: organizationStatusSchema, contactName: z.string().nullable(), contactEmail: z.string().nullable(), createdAt: z.string(), reviewedAt: z.string().nullable(), eventsCount: z.number(), upcomingEventsCount: z.number(), organizersCount: z.number() });
export const organizationDetailSchema = organizationSummarySchema.extend({ rejectionReason: z.string().nullable(), organizers: z.array(z.object({ id: z.string(), name: z.string(), email: z.string() })), invitation: z.object({ email: z.string(), expiresAt: z.string(), status: z.string() }).nullable() });
const pageSchema = <T extends z.ZodType>(item: T) => z.object({ items: z.array(item), page: z.number(), size: z.number(), totalElements: z.number(), totalPages: z.number(), last: z.boolean() });
export const adminOrganizationEventsSchema = pageSchema(z.object({ id: z.string(), slug: z.string(), title: z.string(), category: z.enum(["MUSIC", "TECHNOLOGY", "PARTY", "FOOD"]), remote: z.boolean(), city: z.string().nullable(), startsAt: z.string(), status: z.enum(["UPCOMING", "FINISHED"]), publicationStatus: z.enum(["DRAFT", "PUBLISHED"]) }));
const organizationsSchema = pageSchema(organizationSummarySchema);
const eventsSchema = adminOrganizationEventsSchema;
export type OrganizationStatus = z.infer<typeof organizationStatusSchema>;
export type OrganizationSummary = z.infer<typeof organizationSummarySchema>;
export type OrganizationDetail = z.infer<typeof organizationDetailSchema>;
export type OrganizationFilters = { status?: OrganizationStatus; q?: string; page: number; size?: number };
export type AdminOrganizationEvent = z.infer<typeof eventsSchema>["items"][number];
export type AdminOrganizationPage<T> = { items: T[]; page: number; size: number; totalElements: number; totalPages: number; last: boolean };
export function getAdminOrganizations(filters: OrganizationFilters, signal?: AbortSignal) { return apiGet("admin/organizations", organizationsSchema, { auth: true, signal, params: filters }); }
export function getAdminOrganization(id: string, signal?: AbortSignal) { return apiGet(`admin/organizations/${encodeURIComponent(id)}`, organizationDetailSchema, { auth: true, signal }); }
export function getAdminOrganizationEvents(id: string, page: number, signal?: AbortSignal) { return apiGet(`admin/organizations/${encodeURIComponent(id)}/events`, eventsSchema, { auth: true, signal, params: { page, size: 10 } }); }
export function approveOrganization(id: string) { return apiPost(`admin/organizations/${encodeURIComponent(id)}/approve`, undefined, organizationSummarySchema, { auth: true }); }
export function rejectOrganization(id: string, reason?: string) { return apiPost(`admin/organizations/${encodeURIComponent(id)}/reject`, reason ? { reason } : {}, organizationSummarySchema, { auth: true }); }
export function resendOrganizationInvitation(id: string) { return apiPost(`admin/organizations/${encodeURIComponent(id)}/invitations/resend`, undefined, null, { auth: true }); }
