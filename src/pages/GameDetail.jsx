import React from 'react';
import { Link } from 'react-router-dom';

// --- IMPOR GAMBAR ---
// Menggunakan image_12.png sesuai instruksi kamu untuk gambar di samping teks
import contentImg from '../assets/image_12.jpg'; 

const GameDetail = () => {
  return (
    <div className="min-h-screen bg-[#7BC4FF] font-sans">
      
      {/* --- Navbar (Konsisten) --- */}
      <nav className="flex justify-between items-center px-8 py-5 bg-[#60BBF7]">
        <div className="text-3xl font-bold tracking-tight text-gray-900">
          HobiKita
        </div>
        <ul className="flex space-x-8 text-lg font-semibold text-gray-900">
          <li className="hover:text-gray-700 transition">
            <Link to="/">Home</Link>
          </li>
          {/* Menu My Hobby aktif */}
          <li className="border-b-2 border-black pb-1 cursor-pointer">
            <Link to="/my-hobby">My Hobby</Link>
          </li>
          <li className="hover:text-gray-700 transition">
            <Link to="/about">About Us</Link>
          </li>
        </ul>
      </nav>

      {/* --- Main Content --- */}
      <main className="max-w-6xl mx-auto mt-10 px-6 pb-20">
        
        {/* Header: Judul & Tombol Kembali */}
        <div className="flex justify-between items-center mb-6">
            
            {/* Judul: Bermain Game (Background Hijau Muda) */}
            <div className="bg-[#C6F7C6] px-8 py-3 rounded-2xl shadow-md border-2 border-transparent">
                <h1 className="text-2xl md:text-3xl font-bold text-black">
                    Bermain Game
                </h1>
            </div>

            {/* Tombol Kembali (Merah) */}
            <Link to="/my-hobby">
                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-8 rounded-full shadow-md transition-colors">
                    Kembali
                </button>
            </Link>
        </div>

        {/* Konten Utama (Kotak Hijau Besar) */}
        <div className="bg-[#C6F7C6] rounded-3xl p-8 md:p-12 shadow-lg flex flex-col md:flex-row gap-8 items-start">
            
            {/* Gambar di Samping Kiri */}
            <div className="w-full md:w-1/3 flex-shrink-0">
                <img 
                    src={contentImg} 
                    alt="Kegiatan Bermain Game" 
                    className="w-full h-auto object-cover rounded-xl shadow-sm border border-green-300 bg-white" 
                />
            </div>

            {/* Teks Cerita di Kanan */}
            <div className="w-full md:w-2/3 text-justify text-gray-900 leading-relaxed text-lg">
                <p>
                    Nama saya Arya Ahmad Faraby. Hobi pribadi saya yang paling saya sukai adalah bermain game, khususnya Mobile Legends. Saya mulai menggeluti hobi ini sejak duduk di bangku SMP kelas 8, di mana saya pertama kali mencoba game ini dan langsung terpikat oleh strategi tim dan aksi seru di dalamnya. Selama beberapa tahun terakhir, saya telah menghabiskan banyak waktu untuk berlatih dan bermain secara rutin, bahkan ikut serta dalam berbagai turnamen lokal yang diadakan oleh komunitas gamer. 
                </p>
                <p className="mt-4">
                    Pencapaian terbaik saya adalah meraih posisi juara 3 dalam salah satu turnamen antar-sekolah tahun lalu, yang membuat saya semakin termotivasi untuk terus mengasah skill dan menikmati setiap momen kemenangan bersama teman-teman tim. Bagi saya, bermain Mobile Legends tidak hanya hiburan, tapi juga cara untuk melatih kesabaran, kerja sama, dan kemampuan berpikir cepat di kehidupan sehari-hari.
                </p>
            </div>

        </div>

      </main>
    </div>
  );
};

export default GameDetail;