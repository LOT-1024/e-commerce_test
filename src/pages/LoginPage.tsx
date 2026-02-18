import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Eye, EyeOff, Lock, Mail, Zap, Sprout } from "lucide-react";

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const ok = await login(email, password);
    setLoading(false);
    if (!ok) setError("Email atau password salah. Coba lagi.");
  };

  const fillDemo = (role: "admin" | "customer") => {
    if (role === "admin") {
      setEmail("admin@plantshop.id");
      setPassword("admin123");
    } else {
      setEmail("rudi@gmail.com");
      setPassword("user123");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center relative overflow-hidden">
      
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl animate-pulse" />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-violet-600/10 rounded-full filter blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/5 rounded-full filter blur-3xl" />

      
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-size-[64px_64px]" />

      <div className="relative z-10 w-full max-w-md px-4">
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-emerald-400 to-green-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
              <Sprout className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-black text-white tracking-tight">
                PlantShop
              </h1>
              <p className="text-emerald-400 text-xs font-semibold tracking-widest uppercase">
                Green Store
              </p>
            </div>
          </div>
          <p className="text-slate-400 text-sm">Masuk untuk melanjutkan</p>
        </div>

        
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl shadow-black/50">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3 text-center">
                {error}
              </div>
            )}

            <div>
              <label className="text-slate-300 text-sm font-medium mb-2 block">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@contoh.com"
                  required
                  className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/60 focus:bg-slate-800 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-300 text-sm font-medium mb-2 block">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl pl-11 pr-12 py-3.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/60 focus:bg-slate-800 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-linear-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  Masuk Sekarang
                </>
              )}
            </button>
          </form>

          
          <div className="mt-6 pt-5 border-t border-slate-700/50">
            <p className="text-slate-500 text-xs text-center mb-3">Akun Demo</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => fillDemo("admin")}
                className="bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 hover:border-cyan-500/40 text-slate-300 text-xs font-medium py-2.5 px-3 rounded-lg transition-all text-center"
              >
                <span className="text-emerald-400 block text-xs font-bold mb-0.5">
                  Admin
                </span>
                admin@plantshop.id
              </button>
              <button
                onClick={() => fillDemo("customer")}
                className="bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 hover:border-violet-500/40 text-slate-300 text-xs font-medium py-2.5 px-3 rounded-lg transition-all text-center"
              >
                <span className="text-green-400 block text-xs font-bold mb-0.5">
                  Customer
                </span>
                rudi@gmail.com
              </button>
            </div>
            <p className="text-slate-600 text-xs text-center mt-2">
              Password: admin123 / user123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
