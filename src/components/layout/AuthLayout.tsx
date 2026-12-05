import { Link, Outlet } from "@tanstack/react-router";
import { Ticket } from "lucide-react";

function BrandLink({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="TicketHub, página inicial"
      className={`inline-flex items-center gap-2 rounded-md text-xl font-extrabold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`}
    >
      <Ticket aria-hidden="true" size={25} />
      TicketHub
    </Link>
  );
}

export function AuthLayout() {
  return (
    <main className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-2">
      <section className="hidden min-h-screen flex-col justify-between bg-gradient-to-br from-violet-950 via-violet-900 to-indigo-800 p-12 text-white lg:flex xl:p-16">
        <BrandLink />
        <div className="max-w-lg pb-16">
          <p className="text-4xl font-extrabold leading-tight">
            Viva momentos inesquecíveis
          </p>
          <p className="mt-4 text-lg text-violet-100">
            Encontre experiências para compartilhar e histórias para levar com
            você.
          </p>
        </div>
        <p className="text-sm text-violet-200">
          TicketHub · Seus próximos momentos começam aqui
        </p>
      </section>
      <section className="flex min-h-screen flex-col items-center justify-center px-5 py-10 sm:px-8">
        <BrandLink className="mb-8 text-violet-800 focus-visible:outline-violet-700 lg:hidden" />
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-9">
          <Outlet />
        </div>
      </section>
    </main>
  );
}
