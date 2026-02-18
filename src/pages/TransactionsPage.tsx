import React, { useEffect, useState } from "react";
import { Receipt, Search, Trash2 } from "lucide-react";
import { transactionsApi, formatRupiah } from "../utils/api";
import type { Transaction } from "../types";
import { useAuth } from "../context/AuthContext";

const TransactionsPage: React.FC<{ myOnly?: boolean }> = ({
  myOnly = false,
}) => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [delConfirm, setDelConfirm] = useState<number | null>(null);

  const load = () => {
    const fn =
      myOnly && user
        ? transactionsApi.getByUserId(user.id)
        : transactionsApi.getAll();
    fn.then((t) => {
      setTransactions(t);
      setLoading(false);
    });
  };
  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: number) => {
    await transactionsApi.delete(id);
    setDelConfirm(null);
    load();
  };

  const filtered = transactions.filter((t) => {
    const matchSearch =
      t.transactionCode.toLowerCase().includes(search.toLowerCase()) ||
      t.plantName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statusLabel: Record<string, string> = {
    success: "Berhasil",
    pending: "Pending",
    failed: "Gagal",
  };
  const statusColor: Record<string, string> = {
    success: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    pending: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    failed: "bg-red-500/20 text-red-400 border-red-500/30",
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-white">
          {myOnly ? "Riwayat Transaksi" : "Semua Transaksi"}
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          {myOnly ? "Riwayat pembelian paketmu" : "Kelola semua transaksi"}
        </p>
      </div>

      
      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari transaksi..."
            className="bg-slate-800/60 border border-slate-700/60 rounded-xl pl-9 pr-4 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/60 transition-all w-64"
          />
        </div>
        <div className="flex gap-2">
          {["all", "success", "pending", "failed"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${
                statusFilter === s
                  ? "bg-linear-to-r from-cyan-500 to-violet-600 text-white"
                  : "bg-slate-800/60 text-slate-400 hover:text-white border border-slate-700/60"
              }`}
            >
              {s === "all" ? "Semua" : statusLabel[s]}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <Receipt className="w-12 h-12 text-slate-700 mx-auto mb-3" />
              <p className="text-slate-500">Tidak ada transaksi ditemukan</p>
            </div>
          ) : (
            filtered
              .slice()
              .reverse()
              .map((t) => (
                <div
                  key={t.id}
                  className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4 hover:border-slate-600/50 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <p className="text-white font-bold">{t.plantName}</p>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${statusColor[t.status]}`}
                        >
                          {statusLabel[t.status]}
                        </span>
                      </div>
                      <p className="text-slate-500 text-xs font-mono mb-2">
                        {t.transactionCode}
                      </p>
                      <div className="flex flex-wrap gap-3 text-xs text-slate-400">
                        <span>📱 {t.phone}</span>
                        <span>🏠 {t.address?.substring(0, 20)}...</span>
                        <span>💳 {t.paymentMethod}</span>
                        <span>
                          📅{" "}
                          {new Date(t.createdAt).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <p className="text-emerald-400 font-black text-lg">
                        {formatRupiah(t.amount)}
                      </p>
                      {user?.role === "admin" && (
                        <button
                          onClick={() => setDelConfirm(t.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-400 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
          )}
        </div>
      )}

      
      {delConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-red-500/30 rounded-3xl p-6 w-full max-w-sm shadow-2xl">
            <h3 className="text-white font-bold text-lg mb-2">
              Hapus Transaksi?
            </h3>
            <p className="text-slate-400 text-sm mb-5">
              Data transaksi akan dihapus permanen.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDelConfirm(null)}
                className="flex-1 bg-slate-800 text-slate-300 font-medium py-3 rounded-xl"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(delConfirm)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionsPage;
