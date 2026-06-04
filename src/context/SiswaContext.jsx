import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../utils/supabaseClient';

export const SiswaContext = createContext();

export const useSiswa = () => useContext(SiswaContext);

export const SiswaProvider = ({ children }) => {
  const [totalSaldo, setTotalSaldo] = useState(0);
  const [listSiswa, setListSiswa] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshData = async () => {
    setLoading(true);
    
    // Fetch siswa
    const { data: siswaData } = await supabase.from('siswa').select('*').order('nama');
    if (siswaData) {
      setListSiswa(siswaData);
      const total = siswaData.reduce((acc, curr) => acc + (curr.saldo || 0), 0);
      setTotalSaldo(total);
    }

    // Fetch transactions
    const { data: transData } = await supabase
      .from('transactions')
      .select('*')
      .order('created_at', { ascending: false });
    if (transData) setTransactions(transData);

    setLoading(false);
  };

  const addTransaction = async (siswaId, siswaNama, type, amount) => {
    try {
      // Get current siswa data
      const { data: siswa } = await supabase
        .from('siswa')
        .select('saldo')
        .eq('id', siswaId)
        .single();

      if (!siswa) return { success: false, error: 'Siswa tidak ditemukan' };

      const newSaldo = type === 'setor' 
        ? siswa.saldo + amount 
        : siswa.saldo - amount;

      if (type === 'tarik' && newSaldo < 0) {
        return { success: false, error: 'Saldo tidak mencukupi' };
      }

      // Update saldo siswa
      const { error: updateError } = await supabase
        .from('siswa')
        .update({ saldo: newSaldo })
        .eq('id', siswaId);

      if (updateError) throw updateError;

      // Insert transaction record
      const { error: transError } = await supabase
        .from('transactions')
        .insert([{
          siswa_id: siswaId,
          nama_siswa: siswaNama,
          type: type,
          amount: amount,
          date: new Date().toISOString()
        }]);

      if (transError) throw transError;

      await refreshData();
      return { success: true };
    } catch (error) {
      console.error('Error:', error);
      return { success: false, error: error.message };
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  return (
    <SiswaContext.Provider value={{
      totalSaldo,
      listSiswa,
      transactions,
      loading,
      refreshData,
      addTransaction
    }}>
      {children}
    </SiswaContext.Provider>
  );
};