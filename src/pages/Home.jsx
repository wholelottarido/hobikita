import React from 'react';
import { Link } from 'react-router-dom'; // Untuk link navigasi

// --- IMPOR GAMBAR ---
// Pastikan file gambar sudah ada di folder src/assets/
import rubikImg from '../assets/image_2.png';
import gameboyImg from '../assets/image_3.png';
import rulerImg from '../assets/image_4.png';
import shuttlecockImg from '../assets/image_5.png';
import sportKitImg from '../assets/image_6.png';
import cyclistImg from '../assets/image_7.png';
import basketballImg from '../assets/image_8.png';
import readerImg from '../assets/image_9.png';
import chessImg from '../assets/image_10.png';
import drumImg from '../assets/image_1.png';


const Home = () => {
  return (
    <div className="min-h-screen bg-[#7BC4FF] font-sans overflow-hidden">
      
      {/* --- Navbar --- */}
       <nav className="flex justify-between items-center px-8 py-5 bg-[#60BBF7] relative z-50">
        <div className="text-3xl font-bold tracking-tight text-gray-900">
          HobiKita
        </div>
        <ul className="flex space-x-8 text-lg font-semibold text-gray-900">
          <li className="cursor-pointer border-b-2 border-black pb-1">
            {/* Link ke Halaman Utama */}
            <Link to="/">Home</Link>
          </li>
          <li className="cursor-pointer hover:text-gray-700 transition">
            {/* Link ke Halaman Hobby */}
            <Link to="/my-hobby">My Hobby</Link>
          </li>
          <li className="cursor-pointer hover:text-gray-700 transition">
            {/* Link ke Halaman About (Placeholder) */}
            <Link to="/about">About Us</Link>
          </li>
        </ul>
      </nav>

      {/* --- Hero Section (Area Utama) --- */}
      <main className="flex flex-col items-center justify-center mt-10 px-4">
        
        {/* Container Relatif:
           Ini adalah "kanvas" tempat kita menempelkan gambar-gambar.
           Kita beri tinggi tetap (h-[600px]) agar area komposisinya pas.
        */}
        <div className="relative w-full max-w-5xl h-[600px]">
            
            {/* --- Teks Tengah --- */}
            {/* Kita posisikan tepat di tengah container.
                Menggunakan style inline untuk font-family agar mirip tulisan tangan/marker.
            */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 w-full text-center">
                 <h1 
                    className="text-6xl md:text-8xl text-black" 
                    style={{ fontFamily: '"Comic Sans MS", "Marker Felt", cursive', fontWeight: 'bold' }}
                 >
                  Kelompok 8
                </h1>
            </div>

            {/* --- Penempatan Gambar (Absolute Positioning) --- */}
            {/* Setiap gambar diberi kelas 'absolute'.
               Kita atur posisinya menggunakan top/bottom/left/right (dalam persen atau rem).
               Kita atur ukurannya menggunakan 'w-...' (width).
               Beberapa gambar diputar menggunakan 'rotate-...' agar lebih dinamis.
            */}

            {/* Kiri Atas: Bola Basket */}
            <img src={basketballImg} alt="Basketball" className="absolute top-[10%] left-[15%] w-24 md:w-32 drop-shadow-lg" />

            {/* Atas Tengah Kiri: Gameboy */}
            <img src={gameboyImg} alt="Gameboy" className="absolute top-[5%] left-[30%] w-20 md:w-28 -rotate-12 drop-shadow-lg" />

            {/* Atas Tengah Kanan: Pesepeda */}
            <img src={cyclistImg} alt="Cyclist" className="absolute top-[2%] right-[30%] w-24 md:w-36 drop-shadow-lg" />

            {/* Kanan Atas: Perlengkapan Olahraga */}
            <img src={sportKitImg} alt="Sport Kit" className="absolute top-[12%] right-[15%] w-24 md:w-32 drop-shadow-lg" />
            
            {/* Kanan Tengah: Kok Badminton */}
            <img src={shuttlecockImg} alt="Shuttlecock" className="absolute top-[40%] right-[5%] w-20 md:w-28 rotate-45 drop-shadow-lg" />

            {/* Kanan Bawah: Drum */}
            <img src={drumImg} alt="Drum Kit" className="absolute bottom-[15%] right-[10%] w-32 md:w-48 drop-shadow-lg" />

            {/* Bawah Tengah Kanan: Catur */}
            <img src={chessImg} alt="Chess" className="absolute bottom-[5%] right-[30%] w-24 md:w-32 drop-shadow-lg" />

            {/* Bawah Tengah: Rubik */}
            <img src={rubikImg} alt="Rubik's Cube" className="absolute bottom-[2%] left-[45%] w-20 md:w-28 -rotate-12 drop-shadow-lg" />

            {/* Bawah Kiri: Penggaris & Pensil */}
            <img src={rulerImg} alt="Ruler and Pencil" className="absolute bottom-[15%] left-[20%] w-20 md:w-28 rotate-45 drop-shadow-lg" />

            {/* Kiri Tengah: Orang Membaca */}
            <img src={readerImg} alt="Reading Person" className="absolute top-[40%] left-[5%] w-32 md:w-44 drop-shadow-lg" />

        </div>

      </main>
    </div>
  );
};

export default Home;