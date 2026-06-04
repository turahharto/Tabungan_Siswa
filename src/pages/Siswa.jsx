import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SiswaContext } from '../context/SiswaContext';
import { Search, User, ChevronLeft, UserPlus } from 'lucide-react';

const Siswa = () => {
  const { listSiswa } = useContext(SiswaContext);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredSiswa = listSiswa.filter(siswa =>
    siswa.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
    siswa.nis?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-5 pb-24 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/')} className="text-gray-600">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold">Daftar Siswa</h1>
        </div>
        <button 
          onClick={() => navigate('/siswa/tambah')}
          className="bg-blue-600 text-white p-2 rounded-full shadow-lg"
        >
          <UserPlus size={20} />
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Cari nama atau NIS..."
          className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Total siswa */}
      <div className="text-sm text-gray-500 mb-3">
        {filteredSiswa.length} siswa ditemukan
      </div>

      {/* List siswa */}
      <div className="space-y-3">
        {filteredSiswa.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <User size={48} className="mx-auto mb-3 opacity-50" />
            <p>Tidak ada siswa</p>
            <button 
              onClick={() => navigate('/siswa/tambah')}
              className="mt-3 text-blue-600 font-semibold"
            >
              + Tambah siswa baru
            </button>
          </div>
        ) : (
          filteredSiswa.map(siswa => (
            <div
              key={siswa.id}
              onClick={() => navigate(`/siswa/${siswa.id}`)}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User size={24} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{siswa.nama}</p>
                  <div className="flex gap-3 text-xs text-gray-400 mt-1">
                    <span>NIS: {siswa.nis || '-'}</span>
                    <span>Kelas: {siswa.kelas || '-'}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Saldo</p>
                <p className="font-bold text-green-600">Rp {siswa.saldo?.toLocaleString() || 0}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Siswa;