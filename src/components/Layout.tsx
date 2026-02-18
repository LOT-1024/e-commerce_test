import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  Sprout,
  LayoutDashboard,
  Users,
  Leaf,  
  Receipt,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  currentPage,
  onNavigate,
}) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const adminNav = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "customers", label: "Pelanggan", icon: Users },
    { id: "plants", label: "Tanaman", icon: Leaf }, 
    { id: "transactions", label: "Transaksi", icon: Receipt },
  ];

  const customerNav = [
    { id: "dashboard", label: "Beranda", icon: LayoutDashboard },
    { id: "plants", label: "Beli Tanaman", icon: Leaf },
    { id: "my-transactions", label: "Riwayat", icon: Receipt },
  ];

  const navItems = user?.role === "admin" ? adminNav : customerNav;

  return (
    <div className="min-h-screen bg-slate-950 flex">
      
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-slate-900/95 backdrop-blur border-r border-slate-700/50 flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        
        <div className="p-5 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-emerald-400 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">  
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black text-white tracking-tight">
                PlantShop
              </h1>
              <p className="text-emerald-400 text-xs font-semibold tracking-widest uppercase">
                Green Store
              </p>
            </div>
          </div>
        </div>

        
        <div className="px-4 py-4 border-b border-slate-700/30">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-emerald-500/20 to-green-600/20 border border-slate-700 flex items-center justify-center text-emerald-400 font-bold text-sm">  
              {user?.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">
                {user?.name}
              </p>
              <p className="text-slate-500 text-xs capitalize">{user?.role}</p>
            </div>
          </div>
        </div>

        
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                  active
                    ? "bg-linear-to-r from-emerald-500/20 to-green-600/10 text-emerald-400 border border-emerald-500/20"  
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${active ? "text-emerald-400" : "group-hover:text-emerald-400"}`}  
                />
                {item.label}
                {active && (
                  <ChevronRight className="w-3 h-3 ml-auto text-emerald-400" />  
                )}
              </button>
            );
          })}
        </nav>

        
        <div className="p-4 border-t border-slate-700/30">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </button>
        </div>
      </aside>

      
      <div className="flex-1 flex flex-col min-w-0">
        
        <header className="h-14 bg-slate-900/80 backdrop-blur border-b border-slate-700/50 flex items-center px-4 gap-4 sticky top-0 z-10">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-slate-400 hover:text-white p-1"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <div className="w-7 h-7 rounded-lg bg-linear-to-br from-emerald-500/20 to-green-600/20 border border-slate-700 flex items-center justify-center text-emerald-400 font-bold text-xs">  
              {user?.avatar}
            </div>
            <span className="hidden sm:block text-slate-300 font-medium">
              {user?.name}
            </span>
          </div>
        </header>

        
        <main className="flex-1 p-4 sm:p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
};

export default Layout;