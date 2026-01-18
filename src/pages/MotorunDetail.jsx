import React from 'react';
import { Link } from 'react-router-dom';

// --- IMPOR GAMBAR ---
// Pastikan file image_14.png sudah ada di folder src/assets/
import contentImg from '../assets/image_14.jpg'; 

const MotorunDetail = () => {
  return (
    <div className="min-h-screen bg-[#7BC4FF] font-sans">
      
      {/* --- Navbar --- */}
      <nav className="flex justify-between items-center px-8 py-5 bg-[#60BBF7]">
        <div className="text-3xl font-bold tracking-tight text-gray-900">
          HobiKita
        </div>
        <ul className="flex space-x-8 text-lg font-semibold text-gray-900">
          <li className="hover:text-gray-700 transition">
            <Link to="/">Home</Link>
          </li>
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
            
            {/* Judul: Motoran & Bermain Game (Background Biru Keunguan) */}
            {/* Menggunakan warna #879FF8 agar mirip referensi */}
            <div className="bg-[#879FF8] px-8 py-3 rounded-2xl shadow-md border-2 border-transparent">
                <h1 className="text-xl md:text-3xl font-bold text-black">
                    Motoran & Bermain Game
                </h1>
            </div>

            {/* Tombol Kembali (Merah) */}
            <Link to="/my-hobby">
                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-8 rounded-full shadow-md transition-colors">
                    Kembali
                </button>
            </Link>
        </div>

        {/* Konten Utama (Kotak Biru Keunguan Besar) */}
        <div className="bg-[#879FF8] rounded-3xl p-8 md:p-12 shadow-lg flex flex-col md:flex-row gap-8 items-start">
            
            {/* Gambar di Samping Kiri */}
            <div className="w-full md:w-1/3 flex-shrink-0">
                <img 
                    src={contentImg} 
                    alt="Motoran" 
                    className="w-full h-auto object-cover rounded-xl shadow-sm border border-blue-300 bg-white" 
                />
            </div>

            {/* Teks Cerita di Kanan (Teks Panjang) */}
            <div className="w-full md:w-2/3 text-justify text-gray-900 leading-relaxed text-md md:text-lg">
                <p>
                    Saya memiliki dua hobi utama yang cukup menggambarkan kepribadian saya, yaitu motoran dan bermain game. Bagi saya, motoran bukan sekadar aktivitas berkendara, tetapi juga bentuk kebebasan dan cara untuk melepas penat setelah menjalani rutinitas. Saat menyalakan mesin dan mulai melaju di jalan, ada rasa tenang yang sulit dijelaskan – angin yang berhembus, pemandangan di sepanjang jalan, dan sensasi perjalanan membuat pikiran terasa lebih ringan. Terkadang saya juga menikmati perjalanan jarak jauh, karena di situlah saya bisa menemukan ketenangan sekaligus tantangan, terutama saat melewati rute baru atau kondisi jalan yang beragam.
                </p>
                <p className="mt-4">
                    Selain itu, saya juga memiliki ketertarikan besar terhadap dunia game. Bermain game bagi saya bukan hanya hiburan, tetapi juga sarana untuk melatih strategi, refleks, dan kerja sama tim. Melalui game, saya bisa bertemu banyak orang dengan minat yang sama, belajar bekerja sama dalam tim, dan kadang juga berkompetisi secara sehat. Dunia game memberi ruang bagi saya untuk mengekspresikan diri dan menantang kemampuan berpikir dalam situasi yang dinamis.
                </p>
                <p className="mt-4">
                    Kedua hobi ini, meskipun berbeda, saling melengkapi. Motoran membuat saya aktif dan dekat dengan dunia nyata, sementara bermain game memberi saya kesempatan untuk bereksplorasi dalam dunia virtual. Keduanya sama-sama memberikan keseimbangan antara petualangan dan relaksasi, antara dunia luar dan dunia digital, yang membuat hidup terasa lebih berwarna.
                </p>
            </div>

        </div>

      </main>
    </div>
  );
};

export default MotorunDetail;