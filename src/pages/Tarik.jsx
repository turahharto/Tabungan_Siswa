import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronLeft, User } from 'lucide-react';
import { SiswaContext } from '../context/SiswaContext';

const Tarik = () => {
  const [query, setQuery] = useState('');
  const [selectedSiswa, setSelectedSiswa] = useState(null);
  const [nominal, setNominal] = useState('');
  const [loading, setLoading] = useState(false);
  const { listSiswa, addTransaction } = useContext(SiswaContext);
  const navigate = useNavigate();

  const filteredSiswa = listSiswa.filter((s) =>
    s.nama.toLowerCase().includes(query.toLowerCase())
  );

  const handleTransaction = async () => {
    if (!selectedSiswa) return alert('Pilih siswa terlebih dahulu!');
    if (!nominal || parseInt(nominal) <= 0) return alert('Masukkan nominal yang valid!');
    if (parseInt(nominal) > selectedSiswa.saldo) return alert('Saldo tidak mencukupi!');
    
    setLoading(true);
    const result = await addTransaction(selectedSiswa.id, selectedSiswa.nama, 'tarik', parseInt(nominal));
    
    if (result.success) {
      alert('Berhasil menarik tunai!');
      navigate('/');
    } else {
      alert(result.error || 'Gagal melakukan penarikan');
    }
    setLoading(false);
  };

  return (
    <div className="p-5 pb-24 min-h-screen bg-gray-50">
      <button onClick={() => navigate(-1)} className="mb-4 text-gray-600 flex items-center gap-1">
        <ChevronLeft size={20} /> Kembali
      </button>
      <h1 className="text-xl font-bold mb-6">Tarik Tabungan</h1>

      {!selectedSiswa ? (
        <>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari nama siswa..."
              className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="space-y-3">
            {filteredSiswa.length === 0 ? (
              <p className="text-center text-gray-400 py-10">Siswa tidak ditemukan</p>
            ) : (
              filteredSiswa.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setSelectedSiswa(s)}
                  className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center active:bg-gray-50 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <User size={20} className="text-red-600" />
                    </div>
                    <div>
                      <p className="font-semibold">{s.nama}</p>
                      <p className="text-xs text-gray-400">Kelas {s.kelas}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Saldo</p>
                    <p className="font-bold text-green-600">Rp {s.saldo?.toLocaleString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      ) : (
        <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
          <div className="text-center mb-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <User size={32} className="text-red-600" />
            </div>
            <h3 className="text-xl font-bold">{selectedSiswa.nama}</h3>
            <p className="text-gray-500 text-sm">Kelas {selectedSiswa.kelas}</p>
          </div>
          
          <div className="bg-white rounded-xl p-4 mb-4 text-center">
            <p className="text-sm text-gray-500">Saldo Saat Ini</p>
            <p className="text-2xl font-bold text-green-600">Rp {selectedSiswa.saldo?.toLocaleString()}</p>
          </div>

          <input
            type="number"
            placeholder="Masukkan Nominal Penarikan"
            className="w-full p-4 rounded-xl border-2 border-red-200 focus:border-red-500 outline-none text-xl font-bold mb-4 text-center"
            value={nominal}
            onChange={(e) => setNominal(e.target.value)}
          />

          <button
            onClick={handleTransaction}
            disabled={loading}
            className="w-full bg-red-600 text-white py-4 rounded-xl font-bold shadow-lg disabled:opacity-50"
          >
            {loading ? 'Memproses...' : 'Konfirmasi Penarikan'}
          </button>

          <button
            onClick={() => setSelectedSiswa(null)}
            className="w-full mt-3 text-gray-500 py-2 text-sm"
          >
            Ganti Siswa
          </button>
        </div>
      )}
    </div>
  );
};

export default Tarik;