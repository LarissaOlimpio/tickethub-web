import { apiPost } from "./http";

export interface OrganizationRequestInput {
  companyName: string;
  contactName: string;
  contactEmail: string;
}

export async function requestOrganization(input: OrganizationRequestInput): Promise<void> {
  await apiPost("/public/organizations/requests", input, null);
}
