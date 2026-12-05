import { Link, Outlet } from "@tanstack/react-router";
import { Ticket } from "lucide-react";
import { useSession } from "@/features/auth/hooks/useSession";

export function PublicLayout() {
  const session = useSession();
  const firstName = session?.name.trim().split(/\s+/)[0];
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5"
        >
          <Link
            to="/"
            aria-label="TicketHub, página inicial"
            className="flex items-center gap-2 rounded-md text-xl font-extrabold tracking-tight text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700"
          >
            <Ticket aria-hidden="true" size={24} />
            TicketHub
          </Link>
          <div className="flex items-center gap-5">
            <Link
              to="/"
              className="text-sm font-semibold text-slate-700 hover:text-violet-700 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700"
            >
              Eventos
            </Link>
            {session ? (
              <p className="hidden text-sm text-slate-700 sm:block">
                Olá, <span className="font-semibold">{firstName}</span>
              </p>
            ) : (
              <Link
                to="/login"
                className="rounded-lg bg-violet-700 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
              >
                Entrar
              </Link>
            )}
          </div>
        </nav>
      </header>
      <Outlet />
    </>
  );
}
