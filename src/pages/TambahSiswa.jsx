import React, { useState } from 'react';
import { supabase } from '../utils/supabaseClient';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, UserPlus, Save } from 'lucide-react';

const TambahSiswa = () => {
  const [nama, setNama] = useState('');
  const [kelas, setKelas] = useState('');
  const [nis, setNis] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAddSiswa = async (e) => {
    e.preventDefault();
    
    if (!nama || !kelas || !nis) {
      alert('Semua field harus diisi!');
      return;
    }

    setLoading(true);
    
    const { error } = await supabase
      .from('siswa')
      .insert([{ nama, kelas, nis, saldo: 0 }]);

    if (!error) {
      alert('Siswa Berhasil Ditambah!');
      navigate('/siswa');
    } else {
      alert('Error: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <div className="p-5 pb-24 min-h-screen bg-gray-50">
      <button onClick={() => navigate(-1)} className="mb-4 text-gray-600 flex items-center gap-1">
        <ChevronLeft size={20} /> Kembali
      </button>
      
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <UserPlus size={24} className="text-blue-600" />
          </div>
          <h1 className="text-xl font-bold">Tambah Siswa Baru</h1>
        </div>

        <form onSubmit={handleAddSiswa} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">NIS *</label>
            <input
              type="text"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Contoh: 12345"
              value={nis}
              onChange={(e) => setNis(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap *</label>
            <input
              type="text"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Contoh: Ahmad Fauzi"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kelas *</label>
            <input
              type="text"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Contoh: X RPL 1"
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold mt-4 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Save size={20} />
            {loading ? 'Menyimpan...' : 'Simpan Data Siswa'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TambahSiswa;