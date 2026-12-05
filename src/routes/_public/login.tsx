import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_public/login")({
  validateSearch: (search: Record<string, unknown>): { redirect?: string } => {
    const value = search.redirect;
    const isInternal =
      typeof value === "string" &&
      value.startsWith("/") &&
      !value.startsWith("//");
    return { redirect: isInternal ? value : undefined };
  },
  component: () => <h1 className="p-8 text-2xl font-bold">Entrar</h1>,
});
