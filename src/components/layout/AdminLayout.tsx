import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Ticket } from "lucide-react";
import { useLogout, useSession } from "@/features/auth/hooks/useSession";

export function AdminLayout() {
  const session = useSession();
  const logout = useLogout();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); void navigate({ to: "/" }); };
  return <div className="flex h-dvh flex-col overflow-hidden bg-slate-50">
    <header className="z-40 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white/95 px-5 shadow-sm backdrop-blur">
      <Link to="/" aria-label="TicketHub, página inicial" className="flex items-center gap-2 rounded-md text-xl font-extrabold tracking-tight text-violet-800"><Ticket aria-hidden="true" size={24} />TicketHub</Link>
      <div className="flex items-center gap-3 text-sm text-slate-700">{session && <span className="font-semibold">{session.name}</span>}<button type="button" onClick={handleLogout} className="rounded-lg border border-slate-300 px-3 py-2 font-semibold">Sair</button></div>
    </header>
    <div className="flex min-h-0 min-w-0 flex-1 md:grid md:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="border-b border-slate-200 bg-white px-5 py-3 md:border-b-0 md:border-r md:px-4 md:py-6"><nav aria-label="Menu administrativo" className="flex gap-3 md:flex-col"><Link to="/admin/organizations" search={{ page: 0 }} activeProps={{ className: "bg-violet-50 text-violet-800" }} className="rounded-xl px-4 py-3 font-semibold text-slate-700">Empresas</Link><Link to="/" className="flex items-center gap-2 rounded-xl px-4 py-3 font-semibold text-slate-600">Ver vitrine <ArrowUpRight aria-hidden="true" size={18} /></Link></nav></aside>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-auto px-5 py-5 sm:px-8 md:py-7"><div className="mx-auto w-full max-w-7xl"><Outlet /></div></div>
    </div>
  </div>;
}
