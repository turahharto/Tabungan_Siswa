import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LogIn, Mail, Lock, PiggyBank, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await login(emailOrUsername, password);
    
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center p-5">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        {/* Logo/Icon */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <PiggyBank size={48} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Tabungan Siswa</h1>
          <p className="text-gray-500 text-sm mt-2">Aplikasi Pengelolaan Tabungan Siswa</p>
        </div>

        {/* Form Login */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email atau Username
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={emailOrUsername}
                onChange={(e) => setEmailOrUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Masukkan email atau username"
                autoComplete="off"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Masukkan password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl text-sm text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg disabled:opacity-50"
          >
            <LogIn size={20} />
            {loading ? 'Memproses...' : 'Login'}
          </button>
        </form>

        {/* Link ke Register */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Belum punya akun?{' '}
            <Link to="/register" className="text-blue-600 font-semibold hover:underline">
              Daftar di sini
            </Link>
          </p>
        </div>

        {/* Informasi akun demo */}
        <div className="mt-6 pt-6 border-t border-gray-100">
          <p className="text-xs text-center text-gray-500 mb-3">
            🔐 Demo Akun untuk mencoba:
          </p>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center bg-gray-50 p-2 rounded-lg">
              <span className="font-mono text-gray-600">admin</span>
              <span className="text-gray-400">→</span>
              <span className="font-mono text-gray-600">admin123</span>
              <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">Admin</span>
            </div>
            <div className="flex justify-between items-center bg-gray-50 p-2 rounded-lg">
              <span className="font-mono text-gray-600">guru</span>
              <span className="text-gray-400">→</span>
              <span className="font-mono text-gray-600">guru123</span>
              <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded-full">Guru</span>
            </div>
            <div className="flex justify-between items-center bg-gray-50 p-2 rounded-lg">
              <span className="font-mono text-gray-600">bendahara</span>
              <span className="text-gray-400">→</span>
              <span className="font-mono text-gray-600">bendahara123</span>
              <span className="bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full">Bendahara</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;