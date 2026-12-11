import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Ticket } from "lucide-react";
import { useLogout, useSession } from "@/features/auth/hooks/useSession";

export function OrgLayout() {
  const session = useSession();
  const logout = useLogout();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    void navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen bg-slate-50 md:grid md:grid-cols-[220px_minmax(0,1fr)]">
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-5 shadow-sm backdrop-blur md:col-span-2">
        <Link
          to="/"
          aria-label="TicketHub, página inicial"
          className="flex items-center gap-2 rounded-md text-xl font-extrabold tracking-tight text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700"
        >
          <Ticket aria-hidden="true" size={24} />
          TicketHub
        </Link>
        <div className="flex items-center gap-3 text-sm text-slate-700">
          {session && <span className="font-semibold">{session.name}</span>}
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-slate-300 px-3 py-2 font-semibold text-slate-700 hover:border-violet-400 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
          >
            Sair
          </button>
        </div>
      </header>
      <aside className="border-b border-slate-200 bg-white px-5 py-3 md:min-h-[calc(100vh-4rem)] md:border-b-0 md:border-r md:px-4 md:py-6">
        <nav
          aria-label="Menu do organizador"
          className="flex items-center gap-3 md:flex-col md:items-stretch"
        >
          <Link
            to="/org/events"
            activeProps={{ className: "bg-violet-50 text-violet-800" }}
            className="rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-violet-700"
          >
            Eventos
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl px-4 py-3 font-semibold text-slate-600 hover:bg-violet-50 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-violet-700"
          >
            Ver vitrine <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </nav>
      </aside>
      <div className="min-w-0 px-5 py-7 sm:px-8 md:py-9">
        <div className="mx-auto w-full max-w-7xl">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
