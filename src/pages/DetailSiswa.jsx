import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../utils/supabaseClient';
import { ChevronLeft, User, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

const DetailSiswa = () => {
  const { id } = useParams();
  const [siswa, setSiswa] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const getDetail = async () => {
      const { data } = await supabase.from('siswa').select('*').eq('id', id).single();
      setSiswa(data);
    };
    getDetail();
  }, [id]);

  if (!siswa) return <div className="p-10 text-center text-gray-500">Memuat...</div>;

  return (
    <div className="p-5 pb-24 bg-gray-50 min-h-screen">
      <button onClick={() => navigate(-1)} className="mb-4 text-gray-600 flex items-center gap-1">
        <ChevronLeft size={20}/> Kembali
      </button>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center">
        <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <User size={48} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">{siswa.nama}</h2>
        <p className="text-gray-400 mb-2">NIS: {siswa.nis}</p>
        <p className="text-gray-400 mb-6">Kelas {siswa.kelas}</p>
        
        <div className="bg-gray-50 rounded-2xl p-5 mb-6">
          <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Saldo Tabungan</p>
          <p className="text-3xl font-black text-blue-700">Rp {siswa.saldo?.toLocaleString()}</p>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={() => navigate(`/setor`, { state: { siswaId: siswa.id } })}
            className="flex-1 bg-green-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
          >
            <ArrowUpCircle size={18} /> Setor
          </button>
          <button 
            onClick={() => navigate(`/tarik`, { state: { siswaId: siswa.id } })}
            className="flex-1 bg-red-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
          >
            <ArrowDownCircle size={18} /> Tarik
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailSiswa;