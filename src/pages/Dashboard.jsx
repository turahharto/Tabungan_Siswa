import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { SiswaContext } from '../context/SiswaContext';
import SaldoCard from '../components/SaldoCard';
import MenuButton from '../components/MenuButton';
import { ArrowUpCircle, ArrowDownCircle, UserPlus, Users } from 'lucide-react';

const Dashboard = () => {
  const { totalSaldo, listSiswa } = useContext(SiswaContext);
  const navigate = useNavigate();

  return (
    <div className="p-4 pb-24 min-h-screen bg-gray-50">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">Tabungan Siswa</h1>
        <div className="flex items-center gap-1 text-blue-600 text-sm">
          <Users size={16} />
          <span>{listSiswa.length} Siswa</span>
        </div>
      </div>
      
      <SaldoCard totalSaldo={totalSaldo} />

      <div className="grid grid-cols-2 gap-4 mb-6">
        <MenuButton 
          label="Setor" 
          icon={<ArrowUpCircle size={28} className="text-green-600" />} 
          colorClass="bg-green-100"
          onClick={() => navigate('/setor')}
        />
        <MenuButton 
          label="Tarik" 
          icon={<ArrowDownCircle size={28} className="text-red-600" />} 
          colorClass="bg-red-100"
          onClick={() => navigate('/tarik')}
        />
      </div>

      <button 
        onClick={() => navigate('/siswa')}
        className="w-full flex items-center justify-center gap-2 bg-white p-4 rounded-2xl border border-gray-200 shadow-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all"
      >
        <UserPlus size={20} className="text-blue-600" />
        Tambah Siswa Baru
      </button>

      {/* Preview 3 siswa terbaru */}
      {listSiswa.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-gray-500 mb-3">Daftar Siswa</h3>
          <div className="space-y-2">
            {listSiswa.slice(0, 3).map(siswa => (
              <div 
                key={siswa.id}
                onClick={() => navigate(`/siswa/${siswa.id}`)}
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center cursor-pointer hover:bg-gray-50"
              >
                <div>
                  <p className="font-semibold">{siswa.nama}</p>
                  <p className="text-xs text-gray-400">Kelas {siswa.kelas}</p>
                </div>
                <p className="font-bold text-green-600">Rp {siswa.saldo?.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;