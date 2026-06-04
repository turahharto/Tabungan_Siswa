import React, { createContext, useState, useContext, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';

// Buat Context
const AuthContext = createContext();

// Hook useAuth (yang akan dipanggil di komponen)
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider');
  }
  return context;
};

// Provider (pembungkus aplikasi)
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Cek session saat pertama kali load
  useEffect(() => {
    const storedUser = localStorage.getItem('tabunganUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Fungsi LOGIN
  const login = async (emailOrUsername, password) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .or(`email.eq.${emailOrUsername},username.eq.${emailOrUsername}`)
        .single();

      if (error || !data) {
        return { success: false, error: 'Email/Username atau password salah!' };
      }

      if (data.password !== password) {
        return { success: false, error: 'Email/Username atau password salah!' };
      }

      const userData = {
        id: data.id,
        email: data.email,
        username: data.username,
        name: data.full_name,
        role: data.role
      };
      setUser(userData);
      localStorage.setItem('tabunganUser', JSON.stringify(userData));
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login gagal!' };
    }
  };

  // Fungsi REGISTER
  const register = async (email, username, password, fullName) => {
    try {
      // Cek email sudah terdaftar?
      const { data: existingEmail } = await supabase
        .from('users')
        .select('email')
        .eq('email', email)
        .single();

      if (existingEmail) {
        return { success: false, error: 'Email sudah terdaftar!' };
      }

      // Cek username sudah terdaftar?
      const { data: existingUsername } = await supabase
        .from('users')
        .select('username')
        .eq('username', username)
        .single();

      if (existingUsername) {
        return { success: false, error: 'Username sudah terdaftar!' };
      }

      // Simpan user baru
      const { data, error } = await supabase
        .from('users')
        .insert([{
          email: email,
          username: username,
          password: password,
          full_name: fullName,
          role: 'user',
          created_at: new Date().toISOString()
        }])
        .select();

      if (error) throw error;

      // Auto login setelah register
      const userData = {
        id: data[0].id,
        email: email,
        username: username,
        name: fullName,
        role: 'user'
      };
      setUser(userData);
      localStorage.setItem('tabunganUser', JSON.stringify(userData));
      
      return { success: true };
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, error: 'Gagal mendaftar: ' + error.message };
    }
  };

  // Fungsi LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem('tabunganUser');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};