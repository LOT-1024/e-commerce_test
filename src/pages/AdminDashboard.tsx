import React, { useEffect, useState } from 'react';
import { Users, Receipt, TrendingUp, ArrowUpRight, Sprout } from 'lucide-react';
import { usersApi, plantsApi, transactionsApi, formatRupiah } from '../utils/api';  
import type { Transaction, User } from '../types';

const AdminDashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [plants, setPlants] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([usersApi.getAll(), plantsApi.getAll(), transactionsApi.getAll()])  
      .then(([u, p, t]) => {
        setUsers(u.filter((x: User) => x.role === 'customer'));
        setPlants(p);
        setTransactions(t);
        setLoading(false);
      });
  }, []);

  const totalRevenue = transactions.filter(t => t.status === 'success').reduce((s, t) => s + t.amount, 0);

  const stats = [
    { label: 'Total Pelanggan', value: users.length, icon: Users, color: 'from-emerald-500 to-green-600', glow: 'shadow-emerald-500/20' },
    { label: 'Tanaman Tersedia', value: plants.length, icon: Sprout, color: 'from-green-500 to-lime-600', glow: 'shadow-green-500/20' },
    { label: 'Total Transaksi', value: transactions.length, icon: Receipt, color: 'from-amber-500 to-orange-600', glow: 'shadow-amber-500/20' },
    { label: 'Total Pendapatan', value: formatRupiah(totalRevenue), icon: TrendingUp, color: 'from-emerald-500 to-teal-600', glow: 'shadow-emerald-500/20' },
  ];

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />  
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-white">Dashboard</h2>
        <p className="text-slate-400 text-sm mt-1">Selamat datang kembali, Admin</p>
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5 hover:border-slate-600/50 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl bg-linear-to-br ${s.color} flex items-center justify-center shadow-lg ${s.glow}`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-600" />
              </div>
              <p className="text-2xl font-black text-white">{s.value}</p>
              <p className="text-slate-400 text-sm mt-1">{s.label}</p>
            </div>
          );
        })}
      </div>

      
      <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5">
        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
          <Receipt className="w-4 h-4 text-emerald-400" />  
          Transaksi Terbaru
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="text-left text-slate-500 font-medium pb-3">Kode</th>
                <th className="text-left text-slate-500 font-medium pb-3">Tanaman</th>  
                <th className="text-left text-slate-500 font-medium pb-3">Nominal</th>
                <th className="text-left text-slate-500 font-medium pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="space-y-2">
              {transactions.slice(-5).reverse().map(t => (
                <tr key={t.id} className="border-b border-slate-800/50">
                  <td className="py-3 text-slate-300 font-mono text-xs">{t.transactionCode}</td>
                  <td className="py-3 text-white">{t.plantName}</td>  
                  <td className="py-3 text-emerald-400 font-semibold">{formatRupiah(t.amount)}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${
                      t.status === 'success' ? 'bg-emerald-500/20 text-emerald-400' :
                      t.status === 'pending' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>{t.status === 'success' ? 'Berhasil' : t.status === 'pending' ? 'Pending' : 'Gagal'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;