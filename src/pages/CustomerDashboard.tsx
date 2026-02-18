import React, { useEffect, useState } from "react";
import {
  Zap,
  Receipt,
  TrendingUp,
  Sprout,
  Clock,
  Leaf,
} from "lucide-react";
import { transactionsApi, plantsApi, formatRupiah } from "../utils/api";  
import type { Transaction } from "../types";
import { useAuth } from "../context/AuthContext";

interface CustomerDashboardProps {
  onNavigate: (page: string) => void;
}

const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  onNavigate,
}) => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [plants, setPlants] = useState<any[]>([]);  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      transactionsApi.getByUserId(user!.id),
      plantsApi.getAll(),  
    ]).then(([t, p]) => {
      setTransactions(t);
      setPlants(p);
      setLoading(false);
    });
  }, []);

  const totalSpent = transactions
    .filter((t) => t.status === "success")
    .reduce((s, t) => s + t.amount, 0);
  const lastTx = transactions[transactions.length - 1];

  
  const getCareLevelLabel = (level: string) => {
    const labels: Record<string, string> = {
      easy: "Mudah",
      moderate: "Sedang",
      expert: "Ahli"
    };
    return labels[level] || level;
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />  
      </div>
    );

  return (
    <div className="space-y-6">
      
      <div className="relative bg-linear-to-br from-slate-900 to-slate-800 border border-slate-700/50 rounded-3xl p-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full -translate-y-12 translate-x-12" />  
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-green-500/5 rounded-full translate-y-8 -translate-x-8" />  
        <div className="relative">
          <div className="flex items-center gap-2 mb-1">
            <Sprout className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 text-xs font-semibold tracking-wider uppercase">
              PlantShop
            </span>
          </div>
          <h2 className="text-2xl font-black text-white mb-1">
            Halo, {user?.name.split(" ")[0]}! 👋
          </h2>
          <p className="text-slate-400 text-sm">
            Yuk cari tanaman terbaik untuk ruanganmu  
          </p>
          <div className="mt-4 flex items-center gap-4">
            <div>
              <p className="text-slate-500 text-xs">Saldo Kamu</p>
              <p className="text-white font-black text-2xl">
                {formatRupiah(user?.balance || 0)}
              </p>
            </div>
            <button
              onClick={() => onNavigate("plants")}  
              className="ml-auto flex items-center gap-2 bg-linear-to-r from-emerald-500 to-green-600 text-white text-sm font-bold px-5 py-3 rounded-2xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all"  
            >
              <Zap className="w-4 h-4" />
              Beli Tanaman  
            </button>
          </div>
        </div>
      </div>

      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-3">  
            <Receipt className="w-4 h-4 text-emerald-400" />  
          </div>
          <p className="text-2xl font-black text-white">
            {transactions.length}
          </p>
          <p className="text-slate-400 text-xs mt-1">Total Transaksi</p>
        </div>
        <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-3">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-white">
            {formatRupiah(totalSpent)}
          </p>
          <p className="text-slate-400 text-xs mt-1">Total Pengeluaran</p>
        </div>
      </div>

      
      <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-bold flex items-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-400" />  
            Tanaman Populer  
          </h3>
          <button
            onClick={() => onNavigate("plants")}  
            className="text-emerald-400 text-xs hover:underline"  
          >
            Lihat Semua
          </button>
        </div>
        <div className="space-y-2">
          {plants
            .filter((p) => p.popular)
            .map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-all cursor-pointer"
                onClick={() => onNavigate("plants")}  
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${p.color}20` }}
                >
                  <Sprout className="w-5 h-5" style={{ color: p.color }} />  
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold">{p.name}</p>
                  <p className="text-slate-500 text-xs">
                    {p.category} • Perawatan {getCareLevelLabel(p.careLevel)}  
                  </p>
                </div>
                <p className="text-white font-bold text-sm shrink-0">
                  {formatRupiah(p.price)}
                </p>
              </div>
            ))}
        </div>
      </div>

      
      {lastTx && (
        <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5">
          <h3 className="text-white font-bold mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400" />  
            Transaksi Terakhir
          </h3>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">  
              <Sprout className="w-5 h-5 text-emerald-400" />  
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold">{lastTx.plantName}</p>  
              <p className="text-slate-500 text-xs">
                {new Date(lastTx.createdAt).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="text-right">
              <p className="text-emerald-400 font-bold">
                {formatRupiah(lastTx.amount)}
              </p>
              <span
                className={`text-xs font-semibold ${lastTx.status === "success" ? "text-emerald-400" : "text-amber-400"}`}
              >
                {lastTx.status === "success" ? "Berhasil" : "Pending"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;