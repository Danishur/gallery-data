import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function ContactSidebar() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-orange-50 p-7 sticky top-24">
      {/* Decorative top bar */}
      <div className="h-1 w-12 bg-[#C8490A] rounded-full mb-6" />

      <h3 className="text-xl font-bold text-[#3B2A1A] mb-1">Come and see us</h3>
      <p className="text-sm text-[#8a6f5e] mb-6">Kami senang melayani Anda secara langsung</p>

      <div className="flex flex-col gap-5">
        {/* Address */}
        <div className="flex gap-3 items-start">
          <div className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0 mt-0.5">
            <FaMapMarkerAlt className="text-[#C8490A] text-sm" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#C8490A] uppercase tracking-widest mb-1">Alamat</p>
            <p className="text-sm text-[#3B2A1A] leading-relaxed">
              Jl. Contoh No. 123, Kelurahan Sukamaju,<br />
              Kecamatan Rasa Enak, Kota Snackville,<br />
              Jawa Barat 12345
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex gap-3 items-start">
          <div className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
            <FaPhone className="text-[#C8490A] text-sm" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#C8490A] uppercase tracking-widest mb-1">Telepon / WhatsApp</p>
            <a
              href="tel:+6281275620808"
              className="text-sm text-[#3B2A1A] hover:text-[#C8490A] transition-colors"
            >
              +62 812 7562 0808
            </a>
          </div>
        </div>

        {/* Email */}
        <div className="flex gap-3 items-start">
          <div className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
            <FaEnvelope className="text-[#C8490A] text-sm" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#C8490A] uppercase tracking-widest mb-1">Email</p>
            <a
              href="mailto:info@lenisnacks.com"
              className="text-sm text-[#3B2A1A] hover:text-[#C8490A] transition-colors break-all"
            >
              info@lenisnacks.com
            </a>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="mt-7 pt-5 border-t border-orange-50">
        <a
          href="https://wa.me/6281275620808"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 bg-[#C8490A] hover:bg-[#a83c08] text-white text-sm font-semibold rounded-xl py-3 transition-colors duration-200"
        >
          <FaPhone className="text-xs" />
          Hubungi Kami
        </a>
      </div>
    </div>
  );
}
