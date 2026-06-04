import React, { useContext, useEffect, useState } from 'react';
import { SiswaContext } from '../context/SiswaContext';

const Grafik = () => {
  const { transactions, listSiswa } = useContext(SiswaContext);
  const [chartData, setChartData] = useState([]);
  const [topSiswa, setTopSiswa] = useState([]);

  useEffect(() => {
    // Top 5 siswa dengan saldo tertinggi
    const sorted = [...listSiswa].sort((a, b) => (b.saldo || 0) - (a.saldo || 0));
    setTopSiswa(sorted.slice(0, 5));

    // Data transaksi per bulan (6 bulan terakhir)
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const last6Months = [];
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const month = new Date(now.getFullYear(), now.getMonth() - i, 1);
      last6Months.push({
        month: monthNames[month.getMonth()],
        year: month.getFullYear(),
        setor: 0,
        tarik: 0
      });
    }

    transactions.forEach(trans => {
      const transDate = new Date(trans.created_at || trans.date);
      const monthIndex = last6Months.findIndex(
        m => m.month === monthNames[transDate.getMonth()] && m.year === transDate.getFullYear()
      );
      if (monthIndex !== -1) {
        if (trans.type === 'setor') {
          last6Months[monthIndex].setor += trans.amount;
        } else {
          last6Months[monthIndex].tarik += trans.amount;
        }
      }
    });

    setChartData(last6Months);
  }, [transactions, listSiswa]);

  const maxAmount = Math.max(...chartData.flatMap(d => [d.setor, d.tarik]), 1);

  return (
    <div className="p-5 pb-24 min-h-screen bg-gray-50">
      <h1 className="text-xl font-bold mb-6">Statistik Tabungan</h1>

      {/* Bar chart */}
      <div className="bg-white p-4 rounded-2xl shadow-sm mb-6">
        <p className="text-sm text-gray-500 mb-4">Transaksi 6 Bulan Terakhir</p>
        <div className="flex items-end justify-between gap-2 h-64">
          {chartData.map((data, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 flex-1">
              <div className="relative w-full flex flex-col items-center gap-1">
                <div 
                  className="w-full bg-green-500 rounded-t-lg transition-all duration-500"
                  style={{ height: `${(data.setor / maxAmount) * 150}px` }}
                />
                <div 
                  className="w-full bg-red-500 rounded-t-lg transition-all duration-500"
                  style={{ height: `${(data.tarik / maxAmount) * 150}px` }}
                />
              </div>
              <span className="text-xs font-medium text-gray-500">{data.month}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-4 mt-4 text-xs">
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded"></div><span>Setor</span></div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded"></div><span>Tarik</span></div>
        </div>
      </div>

      {/* Top 5 saldo */}
      <div className="bg-white p-4 rounded-2xl shadow-sm">
        <p className="text-sm text-gray-500 mb-4">5 Besar Saldo Tertinggi</p>
        <div className="space-y-3">
          {topSiswa.map((siswa, idx) => {
            const percentage = topSiswa[0]?.saldo ? (siswa.saldo / topSiswa[0].saldo) * 100 : 0;
            return (
              <div key={siswa.id}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">{idx + 1}. {siswa.nama}</span>
                  <span className="font-bold text-green-600">Rp {siswa.saldo?.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Grafik;