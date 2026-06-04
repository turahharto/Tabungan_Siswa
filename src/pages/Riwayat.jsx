import React, { useContext, useState } from 'react';
import { SiswaContext } from '../context/SiswaContext';
import { ArrowUpCircle, ArrowDownCircle, Search } from 'lucide-react';

const Riwayat = () => {
  const { transactions, loading } = useContext(SiswaContext);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredTransactions = transactions.filter(trans => {
    if (filter !== 'all' && trans.type !== filter) return false;
    if (search && !trans.nama_siswa.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  if (loading) {
    return <div className="p-10 text-center text-gray-500">Memuat riwayat...</div>;
  }

  return (
    <div className="p-5 pb-24 min-h-screen bg-gray-50">
      <h1 className="text-xl font-bold mb-6">Riwayat Transaksi</h1>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-4">
        {['all', 'setor', 'tarik'].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === type 
                ? type === 'setor' ? 'bg-green-500 text-white' 
                  : type === 'tarik' ? 'bg-red-500 text-white'
                  : 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200'
            }`}
          >
            {type === 'all' ? 'Semua' : type === 'setor' ? 'Setoran' : 'Penarikan'}
          </button>
        ))}
      </div>

      {/* Search bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Cari nama siswa..."
          className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Transactions list */}
      <div className="space-y-3">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <p>Belum ada transaksi</p>
          </div>
        ) : (
          filteredTransactions.map((trans, idx) => (
            <div
              key={idx}
              className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-l-transparent"
              style={{
                borderLeftColor: trans.type === 'setor' ? '#10B981' : '#EF4444'
              }}
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-gray-800">{trans.nama_siswa}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(trans.created_at || trans.date).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <div className={`flex items-center gap-1 font-bold ${
                  trans.type === 'setor' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {trans.type === 'setor' ? <ArrowUpCircle size={16} /> : <ArrowDownCircle size={16} />}
                  <span>
                    {trans.type === 'setor' ? '+' : '-'} Rp {trans.amount?.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Riwayat;