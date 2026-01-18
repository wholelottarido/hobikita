import React from 'react';
import { Link } from 'react-router-dom'; // Untuk link navigasi

// --- IMPOR GAMBAR SESUAI REQUEST ---
import gameImg from '../assets/image_10.png';
import motorImg from '../assets/image_11.png';
import badmintonImg from '../assets/image_9.png'; // Pastikan file ini ada

const MyHobby = () => {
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
      <main className="flex flex-col items-center mt-10 px-4">
        
        {/* Judul Halaman */}
        <h1 
          className="text-5xl md:text-6xl text-black mb-12 mt-5 text-center"
          style={{ fontFamily: '"Comic Sans MS", "Marker Felt", cursive', fontWeight: 'bold' }}
        >
          Pilih Hobi Kita
        </h1>

        {/* --- Grid Kartu Hobi --- */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-16">
          
          {/* Kartu 1: Game */}
         <Link to="/my-hobby/game"> 
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-56 h-56 bg-[#AEE2FF] rounded-3xl flex items-center justify-center shadow-lg transition-transform transform group-hover:scale-110 border-2 border-transparent group-hover:border-blue-300">
                <div className="w-36 h-36 bg-white/50 rounded-2xl flex items-center justify-center shadow-sm">
                    <img src={gameImg} alt="Game" className="w-24 drop-shadow-md" />
                </div>
              </div>
              <h2 className="text-3xl font-bold mt-6 text-black">Game</h2>
            </div>
          </Link>

          {/* Kartu 2: Motorun */}
          <Link to="/my-hobby/motorun">
            <div className="flex flex-col items-center group cursor-pointer">
               <div className="w-56 h-56 bg-[#AEE2FF] rounded-3xl flex items-center justify-center shadow-lg transition-transform transform group-hover:scale-110 border-2 border-transparent group-hover:border-blue-300">
                  <div className="w-36 h-36 bg-white/50 rounded-2xl flex items-center justify-center shadow-sm">
                    {/* Gambar Motor (image_11 sesuai instruksi awal) */}
                    <img src={motorImg} alt="Motorun" className="w-28 drop-shadow-md" />
                  </div>
              </div>
              <h2 className="text-3xl font-bold mt-6 text-black">Motorun</h2>
            </div>
          </Link>

          {/* Kartu 3: Badminton */}
         <Link to="/my-hobby/badminton">
            <div className="flex flex-col items-center group cursor-pointer">
               <div className="w-56 h-56 bg-[#AEE2FF] rounded-3xl flex items-center justify-center shadow-lg transition-transform transform group-hover:scale-110 border-2 border-transparent group-hover:border-blue-300">
                  <div className="w-36 h-36 bg-white/50 rounded-2xl flex items-center justify-center shadow-sm">
                    {/* Pastikan ini gambar icon badminton (image_12.png) */}
                    <img src={badmintonImg} alt="Badminton" className="w-24 rotate-45 drop-shadow-md" />
                  </div>
              </div>
              <h2 className="text-3xl font-bold mt-6 text-black">Badminton</h2>
            </div>
          </Link>

        </div>
      </main>
    </div>
  );
};

export default MyHobby;