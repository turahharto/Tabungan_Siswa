import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, History, Users, BarChart3, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const menu = [
    { name: 'Beranda', path: '/', icon: <Home size={20} /> },
    { name: 'Riwayat', path: '/riwayat', icon: <History size={20} /> },
    { name: 'Siswa', path: '/siswa', icon: <Users size={20} /> },
    { name: 'Grafik', path: '/grafik', icon: <BarChart3 size={20} /> },
  ];

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-2xl z-50 max-w-md mx-auto">
      {/* Info user dan logout */}
      <div className="flex justify-between items-center px-4 py-2 bg-gray-50 border-b">
        <span className="text-xs text-gray-500">
          Login sebagai: <span className="font-semibold text-blue-600">{user?.name || user?.username}</span>
        </span>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 text-red-600 text-sm hover:bg-red-50 px-3 py-1 rounded-lg transition-all"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
      
      {/* Menu navbar */}
      <div className="flex justify-around py-3 pb-5">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 transition-all ${
              location.pathname === item.path 
                ? 'text-blue-600 font-bold scale-105' 
                : 'text-gray-400'
            }`}
          >
            {item.icon}
            <span className="text-[10px] uppercase tracking-wide">{item.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Navbar;