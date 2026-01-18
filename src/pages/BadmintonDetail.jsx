import React from 'react';
import { Link } from 'react-router-dom';

// --- IMPOR GAMBAR ---
// Pastikan ada file image_13.png di folder assets untuk gambar konten ini
import contentImg from '../assets/image_13.png'; 

const BadmintonDetail = () => {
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
            
            {/* Judul: Badminton (Background Hijau Muda - Cyan) */}
            <div className="bg-[#A7F3F6] px-8 py-3 rounded-2xl shadow-md border-2 border-transparent">
                <h1 className="text-2xl md:text-3xl font-bold text-black">
                    Badminton
                </h1>
            </div>

            {/* Tombol Kembali (Merah) */}
            <Link to="/my-hobby">
                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-8 rounded-full shadow-md transition-colors">
                    Kembali
                </button>
            </Link>
        </div>

        {/* Konten Utama (Kotak Hijau Muda/Cyan Besar) */}
        {/* Menggunakan warna background #A7F3F6 agar mirip desain referensi */}
        <div className="bg-[#A7F3F6] rounded-3xl p-8 md:p-12 shadow-lg flex flex-col md:flex-row gap-8 items-start">
            
            {/* Gambar di Samping Kiri */}
            <div className="w-full md:w-1/3 flex-shrink-0">
                <img 
                    src={contentImg} 
                    alt="Kegiatan Badminton" 
                    className="w-full h-auto object-cover rounded-xl shadow-sm border border-cyan-300 bg-white" 
                />
            </div>

            {/* Teks Cerita di Kanan */}
            <div className="w-full md:w-2/3 text-justify text-gray-900 leading-relaxed text-lg">
                <p>
                    Bulutangkis atau badminton adalah salah satu olahraga raket yang dimainkan oleh dua orang (tunggal) atau dua pasangan (ganda) yang saling berhadapan di atas lapangan yang dipisahkan oleh jaring (net). Permainan ini menuntut kecepatan, ketepatan, dan ketangkasan, sehingga sangat menyenangkan sekaligus menantang bagi siapa pun yang memainkannya.
                </p>
                <p className="mt-4">
                    Dengan perlengkapan yang sederhana — raket, shuttlecock, dan sedikit ruang bermain — siapa pun bisa menikmati keseruan bulutangkis, baik di lapangan profesional maupun di halaman rumah. Tak heran jika hobi ini digemari berbagai kalangan, dari anak-anak hingga orang dewasa.
                </p>
            </div>

        </div>

      </main>
    </div>
  );
};

export default BadmintonDetail;