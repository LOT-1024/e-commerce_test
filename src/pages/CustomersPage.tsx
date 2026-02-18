import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Check, Phone, Mail, Wallet } from 'lucide-react';
import { usersApi, formatRupiah } from '../utils/api';
import type { User } from '../types';

const CustomersPage: React.FC = () => {
  const [customers, setCustomers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<'add' | 'edit' | null>(null);
  const [selected, setSelected] = useState<User | null>(null);
  const [delConfirm, setDelConfirm] = useState<number | null>(null);
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', balance: '' });
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const load = () => {
    usersApi.getAll().then(all => {
      setCustomers(all.filter((u: User) => u.role === 'customer'));
      setLoading(false);
    });
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => {
    setForm({ name: '', email: '', password: 'user123', phone: '', balance: '0' });
    setModal('add');
  };

  const openEdit = (c: User) => {
    setSelected(c);
    setForm({ name: c.name, email: c.email, password: c.password, phone: c.phone, balance: String(c.balance || 0) });
    setModal('edit');
  };

  const handleSave = async () => {
    setSaving(true);
    const data = {
      ...form,
      balance: Number(form.balance),
      role: 'customer',
      avatar: form.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase(),
    };
    if (modal === 'add') await usersApi.create(data);
    else if (modal === 'edit' && selected) await usersApi.update(selected.id, { ...selected, ...data });
    setSaving(false);
    setModal(null);
    load();
  };

  const handleDelete = async (id: number) => {
    await usersApi.delete(id);
    setDelConfirm(null);
    load();
  };

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white">Pelanggan</h2>
          <p className="text-slate-400 text-sm mt-1">Kelola data pelanggan</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-linear-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-cyan-500/20">
          <Plus className="w-4 h-4" />
          Tambah
        </button>
      </div>

      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Cari pelanggan..."
        className="w-full max-w-sm bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/60 transition-all"
      />

      {loading ? (
        <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" /></div>
      ) : (
        <div className="grid gap-3">
          {filtered.map(c => (
            <div key={c.id} className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4 flex items-center gap-4 hover:border-slate-600/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-linear-to-br from-cyan-500/20 to-violet-600/20 border border-slate-700 flex items-center justify-center text-cyan-400 font-black text-sm shrink-0">
                {c.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold">{c.name}</p>
                <div className="flex flex-wrap gap-3 mt-1">
                  <span className="flex items-center gap-1 text-slate-400 text-xs"><Mail className="w-3 h-3" />{c.email}</span>
                  <span className="flex items-center gap-1 text-slate-400 text-xs"><Phone className="w-3 h-3" />{c.phone}</span>
                  <span className="flex items-center gap-1 text-emerald-400 text-xs font-semibold"><Wallet className="w-3 h-3" />{formatRupiah(c.balance || 0)}</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(c)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-cyan-500/20 hover:text-cyan-400 text-slate-400 transition-all">
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => setDelConfirm(c.id)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-400 transition-all">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <p className="text-center text-slate-500 py-8">Tidak ada pelanggan ditemukan</p>}
        </div>
      )}

      
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700/50 rounded-3xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white font-bold text-lg">{modal === 'add' ? 'Tambah Pelanggan' : 'Edit Pelanggan'}</h3>
              <button onClick={() => setModal(null)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Nama Lengkap', key: 'name', type: 'text', placeholder: 'Nama pelanggan' },
                { label: 'Email', key: 'email', type: 'email', placeholder: 'email@contoh.com' },
                { label: 'Password', key: 'password', type: 'text', placeholder: 'Password' },
                { label: 'No. HP', key: 'phone', type: 'tel', placeholder: '08xxxxxxxxxx' },
                { label: 'Saldo (Rp)', key: 'balance', type: 'number', placeholder: '0' },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-slate-300 text-sm font-medium mb-1.5 block">{f.label}</label>
                  <input
                    type={f.type}
                    value={(form as any)[f.key]}
                    onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    placeholder={f.placeholder}
                    className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/60 transition-all"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setModal(null)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-3 rounded-xl transition-all">Batal</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 bg-linear-to-r from-cyan-500 to-violet-600 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Check className="w-4 h-4" />Simpan</>}
              </button>
            </div>
          </div>
        </div>
      )}

      
      {delConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-red-500/30 rounded-3xl p-6 w-full max-w-sm shadow-2xl">
            <h3 className="text-white font-bold text-lg mb-2">Hapus Pelanggan?</h3>
            <p className="text-slate-400 text-sm mb-5">Tindakan ini tidak bisa dibatalkan.</p>
            <div className="flex gap-3">
              <button onClick={() => setDelConfirm(null)} className="flex-1 bg-slate-800 text-slate-300 font-medium py-3 rounded-xl">Batal</button>
              <button onClick={() => handleDelete(delConfirm)} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl">Hapus</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomersPage;
