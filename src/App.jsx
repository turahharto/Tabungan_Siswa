import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Setor from './pages/Setor';
import Tarik from './pages/Tarik';
import Siswa from './pages/Siswa';
import TambahSiswa from './pages/TambahSiswa';
import Riwayat from './pages/Riwayat';
import Grafik from './pages/Grafik';
import DetailSiswa from './pages/DetailSiswa';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Halaman tanpa proteksi */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Halaman yang diproteksi (harus login dulu) */}
          <Route path="/*" element={
            <ProtectedRoute>
              <div className="max-w-md mx-auto bg-gray-50 shadow-xl min-h-screen relative pb-20">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/setor" element={<Setor />} />
                  <Route path="/tarik" element={<Tarik />} />
                  <Route path="/siswa" element={<Siswa />} />
                  <Route path="/siswa/tambah" element={<TambahSiswa />} />
                  <Route path="/riwayat" element={<Riwayat />} />
                  <Route path="/grafik" element={<Grafik />} />
                  <Route path="/siswa/:id" element={<DetailSiswa />} />
                </Routes>
                <Navbar />
              </div>
            </ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;