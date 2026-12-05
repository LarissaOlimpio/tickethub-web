import type { Role } from "@/features/auth/schemas";

export interface MockUser {
  name: string;
  email: string;
  password: string;
  role: Role;
}

export const seedUsers: MockUser[] = [
  {
    name: "Maria Silva",
    email: "customer@example.com",
    password: "Senha@123",
    role: "CUSTOMER",
  },
  {
    name: "Organizador TicketHub",
    email: "organizer@example.com",
    password: "Senha@123",
    role: "ORGANIZER",
  },
  {
    name: "Administrador TicketHub",
    email: "admin@example.com",
    password: "Senha@123",
    role: "ADMIN",
  },
];
