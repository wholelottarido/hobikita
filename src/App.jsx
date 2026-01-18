import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MyHobby from './pages/MyHobby';
import About from './pages/About';

// Detail Hobi
import GameDetail from './pages/GameDetail';
import BadmintonDetail from './pages/BadmintonDetail';
import MotorunDetail from './pages/MotorunDetail';

// Detail Anggota
import AryaDetail from './pages/AryaDetail';
import AnimasiArya from './pages/AnimasiArya';
import VideoArya from './pages/VideoArya';

import FachrulDetail from './pages/FachrulDetail';
import AnimasiFachrul from './pages/AnimasiFachrul';
import VideoFachrul from './pages/VideoFachrul';

// --- Import Halaman Baru Habibie ---
import HabibieDetail from './pages/HabibieDetail';
import AnimasiHabibie from './pages/AnimasiHabibie';
import VideoHabibie from './pages/VideoHabibie';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/my-hobby" element={<MyHobby />} />
        <Route path="/about" element={<About />} />
        
        {/* Hobi Details */}
        <Route path="/my-hobby/game" element={<GameDetail />} />
        <Route path="/my-hobby/badminton" element={<BadmintonDetail />} />
        <Route path="/my-hobby/motorun" element={<MotorunDetail />} />

        {/* Arya Routes */}
        <Route path="/about/arya" element={<AryaDetail />} />
        <Route path="/about/arya/animasi" element={<AnimasiArya />} />
        <Route path="/about/arya/video" element={<VideoArya />} />

        {/* Fachrul Routes */}
        <Route path="/about/fachrul" element={<FachrulDetail />} />
        <Route path="/about/fachrul/animasi" element={<AnimasiFachrul />} />
        <Route path="/about/fachrul/video" element={<VideoFachrul />} />

        {/* Habibie Routes (BARU) */}
        <Route path="/about/habibie" element={<HabibieDetail />} />
        <Route path="/about/habibie/animasi" element={<AnimasiHabibie />} />
        <Route path="/about/habibie/video" element={<VideoHabibie />} />

      </Routes>
    </Router>
  );
}

export default App;