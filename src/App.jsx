import React from 'react';
import Navbar from './components/Navbar';
import GalleryPage from './components/GalleryPage';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#FFFDF7] font-sans">
      <Navbar />
      <GalleryPage />
      <Footer />
    </div>
  );
}

export default App;
