import React from 'react';
import { Link } from 'react-router-dom';

// --- IMPOR GAMBAR ---
import profileImg from '../assets/image_10.png'; 

const About = () => {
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
      <main className="flex flex-col items-center mt-10 px-4 pb-20">
        
        <h1 
          className="text-5xl md:text-6xl text-black mb-16 mt-8 text-center"
          style={{ fontFamily: '"Comic Sans MS", "Marker Felt", cursive', fontWeight: 'bold' }}
        >
          Anggota Kelompok
        </h1>

        <div className="flex flex-col md:flex-row gap-10 md:gap-16 justify-center w-full flex-wrap">
          
          {/* --- KARTU 1: ARYA AHMAD (ADA LINK) --- */}
          <Link to="/about/arya">
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-64 h-80 bg-[#AEE2FF] rounded-2xl flex flex-col items-center justify-center shadow-lg transition-transform transform group-hover:scale-105 duration-300 border-2 border-transparent group-hover:border-blue-400">
                 <div className="w-48 h-56 bg-[#F5F5F5] border border-gray-200 rounded-xl flex items-center justify-center shadow-sm mb-4">
                    <img src={profileImg} alt="Profile" className="w-28 drop-shadow-md" />
                 </div>
              </div>
              <h2 className="text-2xl font-bold mt-6 text-center text-gray-900">
                Arya Ahmad
              </h2>
            </div>
          </Link>

          {/* --- KARTU 2: FACHRUL (BELUM ADA LINK) --- */}
         <Link to="/about/fachrul">
            <div className="flex flex-col items-center group cursor-pointer">
                <div className="w-64 h-80 bg-[#AEE2FF] rounded-2xl flex flex-col items-center justify-center shadow-lg transition-transform transform group-hover:scale-105 duration-300 border-2 border-transparent group-hover:border-blue-400">
                   <div className="w-48 h-56 bg-[#F5F5F5] border border-gray-200 rounded-xl flex items-center justify-center shadow-sm mb-4">
                      {/* Pastikan menggunakan profileImg atau gambar khusus jika ada */}
                      <img src={profileImg} alt="Profile" className="w-28 drop-shadow-md" />
                   </div>
                </div>
                <h2 className="text-2xl font-bold mt-6 text-center text-gray-900">
                  Fachrul Afrizal R
                </h2>
            </div>
          </Link>

          {/* --- KARTU 3: HABIBIE (BELUM ADA LINK) --- */}
         <Link to="/about/habibie">
            <div className="flex flex-col items-center group cursor-pointer">
                <div className="w-64 h-80 bg-[#AEE2FF] rounded-2xl flex flex-col items-center justify-center shadow-lg transition-transform transform group-hover:scale-105 duration-300 border-2 border-transparent group-hover:border-blue-400">
                   <div className="w-48 h-56 bg-[#F5F5F5] border border-gray-200 rounded-xl flex items-center justify-center shadow-sm mb-4">
                      <img src={profileImg} alt="Profile" className="w-28 drop-shadow-md" />
                   </div>
                </div>
                <h2 className="text-2xl font-bold mt-6 text-center text-gray-900">
                  Habibie Rizqi
                </h2>
            </div>
          </Link>

        </div>
      </main>
    </div>
  );
};

export default About;