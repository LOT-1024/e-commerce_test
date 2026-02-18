import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Check, Sprout, Sun, Droplets, Star, ShoppingCart, Leaf } from 'lucide-react';
import { plantsApi, transactionsApi, usersApi, formatRupiah, generateTransactionCode } from '../utils/api';
import type { Plant, User } from '../types';
import { useAuth } from '../context/AuthContext';

interface PlantsPageProps {
  onNavigate?: (page: string) => void;
}

const PlantsPage: React.FC<PlantsPageProps> = ({ onNavigate }) => {
  const { user, updateUser } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<'add' | 'edit' | 'buy' | null>(null);
  const [selected, setSelected] = useState<Plant | null>(null);
  const [delConfirm, setDelConfirm] = useState<number | null>(null);
  const [buying, setBuying] = useState(false);
  const [buySuccess, setBuySuccess] = useState(false);
  const [payMethod, setPayMethod] = useState('Transfer Bank');
  const [buyAddress, setBuyAddress] = useState('');
  const [buyPhone, setBuyPhone] = useState(user?.phone || '');
  const [form, setForm] = useState({ 
    name: '', 
    category: 'indoor', 
    price: '', 
    careLevel: 'easy', 
    light: 'medium', 
    water: 'moderate', 
    description: '', 
    popular: false, 
    color: '#10b981' 
  });
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState('all');

  const load = () => {
    plantsApi.getAll().then(p => { setPlants(p); setLoading(false); });
  };
  useEffect(() => { load(); }, []);

  const categories = ['all', 'indoor', 'outdoor', 'succulent', 'herb', 'flower'];
  const filtered = filter === 'all' ? plants : plants.filter(p => p.category === filter);

  const openAdd = () => {
    setForm({ name: '', category: 'indoor', price: '', careLevel: 'easy', light: 'medium', water: 'moderate', description: '', popular: false, color: '#10b981' });
    setModal('add');
  };
  
  const openEdit = (p: Plant) => {
    setSelected(p);
    setForm({ 
      name: p.name, 
      category: p.category, 
      price: String(p.price), 
      careLevel: p.careLevel, 
      light: p.light, 
      water: p.water, 
      description: p.description, 
      popular: p.popular, 
      color: p.color 
    });
    setModal('edit');
  };
  
  const openBuy = (p: Plant) => {
    setSelected(p);
    setBuyPhone(user?.phone || '');
    setBuyAddress('');
    setPayMethod('Transfer Bank');
    setBuySuccess(false);
    setModal('buy');
  };

  const handleSave = async () => {
    setSaving(true);
    const data = { ...form, price: Number(form.price) };
    if (modal === 'add') await plantsApi.create(data);
    else if (modal === 'edit' && selected) await plantsApi.update(selected.id, { ...selected, ...data });
    setSaving(false);
    setModal(null);
    load();
  };

  const handleDelete = async (id: number) => {
    await plantsApi.delete(id);
    setDelConfirm(null);
    load();
  };

  const handleBuy = async () => {
    if (!selected || !user) return;
    setBuying(true);
    const txData = {
      userId: user.id,
      plantId: selected.id,
      plantName: selected.name,
      amount: selected.price,
      status: 'success',
      paymentMethod: payMethod,
      phone: buyPhone,
      address: buyAddress,
      createdAt: new Date().toISOString(),
      transactionCode: generateTransactionCode(),
    };
    await transactionsApi.create(txData);
    
    const newBalance = (user.balance || 0) - selected.price;
    const updatedUser = { ...user, balance: Math.max(0, newBalance) };
    await usersApi.update(user.id, updatedUser);
    updateUser(updatedUser as User);
    setBuying(false);
    setBuySuccess(true);
  };

  
  const careLevelLabel: Record<string, string> = { easy: 'Mudah', moderate: 'Sedang', expert: 'Ahli' };
  const lightLabel: Record<string, string> = { low: 'Teduh', medium: 'Sedang', bright: 'Terang', direct: 'Langsung' };
  const waterLabel: Record<string, string> = { low: 'Jarang', moderate: 'Sedang', high: 'Sering' };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white">{isAdmin ? 'Tanaman' : 'Beli Tanaman'}</h2>
          <p className="text-slate-400 text-sm mt-1">{isAdmin ? 'Kelola koleksi tanaman' : 'Pilih tanaman untuk ruanganmu'}</p>
        </div>
        {isAdmin && (
          <button onClick={openAdd} className="flex items-center gap-2 bg-linear-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-emerald-500/20">
            <Plus className="w-4 h-4" />Tambah
          </button>
        )}
      </div>

      
      {!isAdmin && (
        <div className="bg-linear-to-r from-emerald-500/10 to-green-600/10 border border-emerald-500/20 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-xs">Saldo Kamu</p>
            <p className="text-white font-black text-xl">{formatRupiah(user?.balance || 0)}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-emerald-500/20 to-green-600/20 flex items-center justify-center">
            <Sprout className="w-5 h-5 text-emerald-400" />
          </div>
        </div>
      )}

      
      <div className="flex gap-2 flex-wrap">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all ${
              filter === c
                ? 'bg-linear-to-r from-emerald-500 to-green-600 text-white'
                : 'bg-slate-800/60 text-slate-400 hover:text-white border border-slate-700/60'
            }`}
          >
            {c === 'all' ? 'Semua' : c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(p => (
            <div key={p.id} className="relative bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5 hover:border-slate-600/50 transition-all group overflow-hidden">
              {p.popular && (
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold px-2 py-0.5 rounded-full">
                  <Star className="w-3 h-3" />Populer
                </div>
              )}

              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: `${p.color}20`, border: `1px solid ${p.color}40` }}>
                <Sprout className="w-6 h-6" style={{ color: p.color }} />
              </div>

              <h3 className="text-white font-bold text-lg">{p.name}</h3>
              <p className="text-slate-400 text-xs mt-1 mb-3">{p.description}</p>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="text-center p-1.5 bg-slate-800/40 rounded-lg">
                  <Sun className="w-3.5 h-3.5 mx-auto text-amber-400 mb-1" />
                  <p className="text-[10px] text-slate-400">Cahaya</p>
                  <p className="text-xs text-white font-medium">{lightLabel[p.light]}</p>
                </div>
                <div className="text-center p-1.5 bg-slate-800/40 rounded-lg">
                  <Droplets className="w-3.5 h-3.5 mx-auto text-blue-400 mb-1" />
                  <p className="text-[10px] text-slate-400">Air</p>
                  <p className="text-xs text-white font-medium">{waterLabel[p.water]}</p>
                </div>
                <div className="text-center p-1.5 bg-slate-800/40 rounded-lg">
                  <Leaf className="w-3.5 h-3.5 mx-auto text-emerald-400 mb-1" />
                  <p className="text-[10px] text-slate-400">Perawatan</p>
                  <p className="text-xs text-white font-medium">{careLevelLabel[p.careLevel]}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-slate-500">Kategori</p>
                  <p className="font-semibold text-sm text-white capitalize">{p.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Harga</p>
                  <p className="text-white font-bold">{formatRupiah(p.price)}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-700/50 flex gap-2">
                {isAdmin ? (
                  <>
                    <button type='button' onClick={() => openEdit(p)} className="flex-1 flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium py-2 rounded-xl transition-all">
                      <Pencil className="w-3.5 h-3.5" />Edit
                    </button>
                    <button type='button' onClick={() => setDelConfirm(p.id)} className="w-9 flex items-center justify-center bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-400 rounded-xl transition-all">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <button onClick={() => openBuy(p)} className="flex-1 flex items-center justify-center gap-1.5 text-white text-sm font-bold py-2.5 rounded-xl transition-all" style={{ background: `linear-gradient(to right, ${p.color}, ${p.color}cc)` }}>
                    <ShoppingCart className="w-4 h-4" />Beli Sekarang
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      
      {(modal === 'add' || modal === 'edit') && isAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700/50 rounded-3xl p-6 w-full max-w-md shadow-2xl my-4">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white font-bold text-lg">{modal === 'add' ? 'Tambah Tanaman' : 'Edit Tanaman'}</h3>
              <button onClick={() => setModal(null)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Nama Tanaman', key: 'name', type: 'text', ph: 'Monstera' },
                { label: 'Harga (Rp)', key: 'price', type: 'number', ph: '50000' },
                { label: 'Deskripsi', key: 'description', type: 'text', ph: 'Deskripsi singkat...' },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-slate-300 text-xs font-medium mb-1 block">{f.label}</label>
                  <input type={f.type} value={(form as any)[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    placeholder={f.ph}
                    className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-2.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500/60 transition-all"
                  />
                </div>
              ))}
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-300 text-xs font-medium mb-1 block">Kategori</label>
                  <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value as any }))}
                    className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500/60">
                    {['indoor', 'outdoor', 'succulent', 'herb', 'flower'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-slate-300 text-xs font-medium mb-1 block">Perawatan</label>
                  <select value={form.careLevel} onChange={e => setForm(p => ({ ...p, careLevel: e.target.value as any }))}
                    className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500/60">
                    <option value="easy">Mudah</option>
                    <option value="moderate">Sedang</option>
                    <option value="expert">Ahli</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-300 text-xs font-medium mb-1 block">Cahaya</label>
                  <select value={form.light} onChange={e => setForm(p => ({ ...p, light: e.target.value as any }))}
                    className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500/60">
                    <option value="low">Teduh</option>
                    <option value="medium">Sedang</option>
                    <option value="bright">Terang</option>
                    <option value="direct">Langsung</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-300 text-xs font-medium mb-1 block">Air</label>
                  <select value={form.water} onChange={e => setForm(p => ({ ...p, water: e.target.value as any }))}
                    className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500/60">
                    <option value="low">Jarang</option>
                    <option value="moderate">Sedang</option>
                    <option value="high">Sering</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-slate-300 text-xs font-medium">Warna</label>
                <input type="color" value={form.color} onChange={e => setForm(p => ({ ...p, color: e.target.value }))}
                  className="w-8 h-8 rounded-lg border border-slate-700 cursor-pointer" />
                <label className="flex items-center gap-2 text-slate-300 text-xs font-medium ml-auto">
                  <input type="checkbox" checked={form.popular} onChange={e => setForm(p => ({ ...p, popular: e.target.checked }))} />
                  Populer
                </label>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setModal(null)} className="flex-1 bg-slate-800 text-slate-300 font-medium py-3 rounded-xl">Batal</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 bg-linear-to-r from-emerald-500 to-green-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2">
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Check className="w-4 h-4" />Simpan</>}
              </button>
            </div>
          </div>
        </div>
      )}

      
      {modal === 'buy' && selected && !isAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700/50 rounded-3xl p-6 w-full max-w-sm shadow-2xl">
            {buySuccess ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-white font-black text-xl mb-2">Pembelian Berhasil!</h3>
                <p className="text-slate-400 text-sm mb-1">Tanaman <span className="text-white font-semibold">{selected.name}</span></p>
                <p className="text-emerald-400 font-bold mb-6">Akan segera dikirim</p>
                <div className="flex gap-3">
                  <button onClick={() => setModal(null)} className="flex-1 bg-slate-800 text-slate-300 font-medium py-3 rounded-xl">Tutup</button>
                  <button onClick={() => { setModal(null); onNavigate?.('my-transactions'); }} className="flex-1 bg-linear-to-r from-emerald-500 to-green-600 text-white font-bold py-3 rounded-xl">Lihat Riwayat</button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-white font-bold text-lg">Konfirmasi Pembelian</h3>
                  <button onClick={() => setModal(null)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
                </div>
                <div className="bg-slate-800/60 rounded-2xl p-4 mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-400 text-sm">Tanaman</span>
                    <span className="text-white font-semibold text-sm">{selected.name}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-400 text-sm">Kategori</span>
                    <span className="text-white text-sm capitalize">{selected.category}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-700">
                    <span className="text-slate-400 text-sm font-semibold">Total</span>
                    <span className="text-emerald-400 font-black">{formatRupiah(selected.price)}</span>
                  </div>
                </div>
                <div className="space-y-3 mb-5">
                  <div>
                    <label className="text-slate-300 text-xs font-medium mb-1 block">No. HP</label>
                    <input type="tel" value={buyPhone} onChange={e => setBuyPhone(e.target.value)}
                      className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500/60" />
                  </div>
                  <div>
                    <label className="text-slate-300 text-xs font-medium mb-1 block">Alamat Pengiriman</label>
                    <textarea value={buyAddress} onChange={e => setBuyAddress(e.target.value)}
                      rows={2}
                      className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500/60" />
                  </div>
                  <div>
                    <label className="text-slate-300 text-xs font-medium mb-1 block">Metode Pembayaran</label>
                    <select value={payMethod} onChange={e => setPayMethod(e.target.value)}
                      className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-emerald-500/60">
                      {['Transfer Bank', 'E-Wallet', 'QRIS', 'Kartu Kredit'].map(m => <option key={m}>{m}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setModal(null)} className="flex-1 bg-slate-800 text-slate-300 font-medium py-3 rounded-xl">Batal</button>
                  <button onClick={handleBuy} disabled={buying} className="flex-1 bg-linear-to-r from-emerald-500 to-green-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2">
                    {buying ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Bayar Sekarang'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      
      {delConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-red-500/30 rounded-3xl p-6 w-full max-w-sm shadow-2xl">
            <h3 className="text-white font-bold text-lg mb-2">Hapus Tanaman?</h3>
            <p className="text-slate-400 text-sm mb-5">Tanaman akan dihapus permanen.</p>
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

export default PlantsPage;