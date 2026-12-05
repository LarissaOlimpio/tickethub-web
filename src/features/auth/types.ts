export type SessionRole = "CUSTOMER" | "ORGANIZER" | "ADMIN";

export interface Session {
  name: string;
  role: SessionRole;
}
