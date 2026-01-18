import React from 'react';
import { Link } from 'react-router-dom';

// --- IMPOR VIDEO ---
// Pastikan nama file videomu benar (contoh: video_arya.mp4)
import videoProfil from '../assets/VideoArya.mp4'; 

const VideoArya = () => {
  return (
    <div className="min-h-screen bg-[#7BC4FF] font-sans">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 bg-[#60BBF7]">
        <div className="text-3xl font-bold tracking-tight text-gray-900">
          HobiKita.id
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
      <main className="max-w-6xl mx-auto mt-10 px-6 pb-20">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-4">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-black">
                Video
            </h1>

            <Link to="/about/arya">
                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-8 rounded-full shadow-md transition-colors">
                    Kembali
                </button>
            </Link>
        </div>

        {/* Container Hijau */}
        <div className="bg-[#C6F7C6] rounded-xl p-6 md:p-10 shadow-lg min-h-[400px] flex items-center justify-center">
            
            {/* --- PLAYER VIDEO PROFIL --- */}
            {/* Saya batasi tingginya (h-[500px]) agar enak dilihat jika videonya vertikal */}
            <video 
                controls 
                className="h-[500px] w-auto rounded-lg shadow-md border-4 border-gray-800 bg-black"
            >
                <source src={videoProfil} type="video/mp4" />
                Browser Anda tidak mendukung tag video.
            </video>
            
        </div>

      </main>
    </div>
  );
};

export default VideoArya;