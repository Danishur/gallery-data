import React from 'react';
import GalleryGrid from './GalleryGrid';
import ContactSidebar from './ContactSidebar';

export default function GalleryPage() {
  return (
    <main>
      {/* Hero / Page Header */}
      <section className="relative overflow-hidden bg-[#3B2A1A] py-20 px-6">
        {/* Decorative circles */}
        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#C8490A]/20 blur-3xl" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-[#C8490A]/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto text-center">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-xs text-orange-300/70 mb-5 tracking-widest uppercase">
            <a href="#" className="hover:text-orange-300 transition-colors">Home</a>
            <span>/</span>
            <span className="text-orange-300">Gallery</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-4">
            Gallery
          </h1>

          <div className="w-16 h-1 bg-[#C8490A] mx-auto rounded-full mb-5" />

          <p className="text-[#C8490A] font-semibold text-lg tracking-widest uppercase mb-3">
            good food, good eating
          </p>
          <p className="text-orange-100/70 text-sm max-w-md mx-auto">
            Have a look at our photo gallery — a glimpse into the delicious world of Leni Snacks.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Gallery Grid — takes most space */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-[#3B2A1A]">Our Products</h2>
                <p className="text-sm text-[#8a6f5e] mt-1">Klik gambar untuk memperbesar</p>
              </div>
              <span className="text-sm text-[#C8490A] font-medium bg-orange-50 px-3 py-1 rounded-full border border-orange-100">
                9 Foto
              </span>
            </div>
            <GalleryGrid />
          </div>

          {/* Contact Sidebar */}
          <div className="w-full lg:w-72 xl:w-80 flex-shrink-0">
            <ContactSidebar />
          </div>
        </div>
      </section>
    </main>
  );
}
