import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileText,
  DollarSign,
  FileCode,
  PenTool,
  Calendar,
  Users,
  Bell,
  Settings,
  Search,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { motion } from "motion/react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: FileText, label: "Contratos", path: "/contracts" },
  { icon: DollarSign, label: "Financeiro", path: "/finances" },
  { icon: FileCode, label: "Templates", path: "/templates" },
  { icon: PenTool, label: "Assinatura Digital", path: "/digital-signature" },
  { icon: Calendar, label: "Agenda", path: "/agenda" },
  { icon: Users, label: "Clientes", path: "/clients" },
  { icon: Bell, label: "Notificações", path: "/notifications" },
  { icon: Settings, label: "Configurações", path: "/settings" },
];

export function Sidebar() {
  const { signOut, user } = useAuth();

  return (
    <aside className="w-64 h-screen border-r border-zinc-800 bg-[#0c0c0e] flex flex-col sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-emerald-500 flex items-center justify-center overflow-hidden">
          {user?.user_metadata?.avatar_url ? (
            <img
              src={user.user_metadata.avatar_url}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <FileText className="text-white h-5 w-5" />
          )}
        </div>
        <div>
          <h1 className="font-bold text-zinc-100 text-xl tracking-tight uppercase">
            Contractfy<span className="text-emerald-500">.</span>
          </h1>
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-zinc-500 group-focus-within:text-emerald-500 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Pesquisar..."
            className="w-full h-9 pl-10 pr-4 bg-zinc-900 border border-zinc-800 rounded-full text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all"
          />
          <div className="absolute right-3 inset-y-0 flex items-center">
            <span className="text-[10px] text-zinc-500 font-mono bg-zinc-950 px-1 rounded border border-zinc-800">
              /
            </span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            children={({ isActive }) => (
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all group",
                  isActive
                    ? "bg-zinc-800/50 text-emerald-400 border border-zinc-700/50"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/30 border border-transparent",
                )}
              >
                <item.icon
                  className={cn(
                    "h-4 w-4",
                    isActive
                      ? "text-emerald-400"
                      : "text-zinc-500 group-hover:text-zinc-300",
                  )}
                />
                {item.label}
              </div>
            )}
          />
        ))}
      </nav>

      <div className="p-4 border-t border-zinc-800 mt-auto">
        <div className="flex items-center gap-3 px-3 py-3 mb-2 rounded-xl bg-zinc-900/50 border border-zinc-800 overflow-hidden">
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-700">
            <span className="text-xs font-bold text-zinc-400">
              {user?.email?.[0].toUpperCase()}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-zinc-100 truncate">
              {user?.email?.split("@")[0]}
            </p>
            <p className="text-[10px] text-zinc-500 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={signOut}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-xs font-medium text-zinc-500 hover:text-red-400 hover:bg-red-400/5 transition-all group"
        >
          <LogOut className="h-4 w-4" />
          Sair do Sistema
        </button>
      </div>
    </aside>
  );
}
