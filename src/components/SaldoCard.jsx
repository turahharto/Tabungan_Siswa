import React from 'react';

const SaldoCard = ({ totalSaldo }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-600 to-blue-500 p-6 rounded-3xl text-white shadow-lg mb-8">
      <p className="text-sm opacity-80 mb-1 font-medium">Total Saldo Siswa</p>
      <h2 className="text-3xl font-extrabold tracking-tight">
        Rp {totalSaldo?.toLocaleString('id-ID') || 0}
      </h2>
    </div>
  );
};

export default SaldoCard;