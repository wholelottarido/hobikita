import React from 'react';
import { Link } from 'react-router-dom';

// --- IMPOR GAMBAR ---
import habibiePhoto from '../assets/Habibie.jpg'; 

const HabibieDetail = () => {
  return (
    <div className="min-h-screen bg-[#7BC4FF] font-sans">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 bg-[#60BBF7]">
        <div className="text-3xl font-bold tracking-tight text-gray-900">
          HobiKita
        </div>
        <ul className="flex space-x-8 text-lg font-semibold text-gray-900">
          <li className="hover:text-gray-700 transition">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-gray-700 transition">
            <Link to="/my-hobby">My Hobby</Link>
          </li>
          <li className="border-b-2 border-black pb-1 cursor-pointer">
            <Link to="/about">About Us</Link>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto mt-10 px-6 pb-20">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-black">
                Biodata diri
            </h1>
            <Link to="/about">
                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-8 rounded-full shadow-md transition-colors">
                    Kembali
                </button>
            </Link>
        </div>

        {/* --- Kartu Biodata (Warna Biru-Ungu / Periwinkle) --- */}
        {/* Menggunakan #879FF8 agar sesuai dengan tema Motorun/Habibie */}
        <div className="bg-[#879FF8] rounded-3xl p-8 md:p-12 shadow-lg relative min-h-[500px] flex flex-col md:flex-row items-center md:items-start gap-10">
            
            {/* Foto Profil */}
            <div className="w-64 h-80 flex-shrink-0">
                <img 
                    src={habibiePhoto} 
                    alt="Habibie Rizqi" 
                    className="w-full h-full object-cover rounded-sm shadow-md" 
                />
            </div>

            {/* Teks Biodata */}
            <div className="flex flex-col space-y-6 text-black w-full">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold">Habibie Rizqi</h2>
                    <p className="text-2xl font-semibold mt-1">Motorun & Game</p>
                </div>
                <div className="mt-4">
                    <h3 className="text-2xl font-medium">Umur</h3>
                    <p className="text-3xl font-bold">22 tahun</p>
                </div>
                <div className="mt-4">
                    <h3 className="text-3xl font-medium">Mahasiswa</h3>
                </div>
            </div>

            {/* Tombol Navigasi Media */}
            <div className="absolute bottom-8 right-8 flex flex-col gap-3">
                <Link to="/about/habibie/animasi">
                    <button className="bg-[#879FF8] border-2 border-black px-6 py-1 rounded-full font-bold hover:bg-blue-400 transition w-full text-center text-black">
                        Animasi
                    </button>
                </Link>
                
                <Link to="/about/habibie/video">
                    <button className="bg-[#879FF8] border-2 border-black px-6 py-1 rounded-full font-bold hover:bg-blue-400 transition w-full text-center text-black">
                        Video
                    </button>
                </Link>
            </div>

        </div>

      </main>
    </div>
  );
};

export default HabibieDetail;