import { Link, Outlet } from "@tanstack/react-router";

export function OrgLayout() {
  return (
    <div className="min-h-screen bg-slate-50 md:grid md:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="border-b border-slate-200 bg-white p-5 md:min-h-screen md:border-b-0 md:border-r">
        <nav aria-label="Menu do organizador">
          <Link
            to="/org/events"
            className="font-semibold text-violet-800 focus-visible:outline-2 focus-visible:outline-violet-700"
          >
            Eventos
          </Link>
        </nav>
      </aside>
      <Outlet />
    </div>
  );
}
