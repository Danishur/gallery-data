import React from 'react';
import { FaFacebookF, FaInstagram, FaTiktok, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { SiShopee } from 'react-icons/si';

const socialLinks = [
  { icon: <FaFacebookF />, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
  { icon: <FaInstagram />, href: '#', label: 'Instagram', color: 'hover:bg-pink-600' },
  { icon: <SiShopee />, href: '#', label: 'Shopee', color: 'hover:bg-orange-500' },
  { icon: <span className="text-xs font-bold">T</span>, href: '#', label: 'Tokopedia', color: 'hover:bg-green-600' },
  { icon: <FaTiktok />, href: '#', label: 'TikTok', color: 'hover:bg-neutral-800' },
];

export default function Footer() {
  return (
    <footer className="bg-[#3B2A1A] text-white">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-[#C8490A] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">L</span>
            </div>
            <span className="text-xl font-bold tracking-wide">
              Leni<span className="text-[#C8490A]">Snacks</span>
            </span>
          </div>
          <p className="text-orange-100/60 text-sm leading-relaxed mb-5">
            Camilan lezat berkualitas tinggi yang dibuat dengan cinta dan bahan-bahan pilihan terbaik.
          </p>
          <div className="flex gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className={`w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all duration-200 ${social.color}`}
              >
                <span className="text-sm">{social.icon}</span>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-[#C8490A] mb-5">Quick Links</h4>
          <ul className="flex flex-col gap-2.5">
            {['Home', 'About Us', 'Products', 'Gallery', 'Distributor/Reseller', 'Contact'].map((link) => (
              <li key={link}>
                <a href="#" className="text-sm text-orange-100/60 hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-px bg-[#C8490A] transition-all duration-200 group-hover:w-3" />
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-[#C8490A] mb-5">Hubungi Kami</h4>
          <div className="flex flex-col gap-4">
            <div className="flex gap-3 items-start">
              <FaMapMarkerAlt className="text-[#C8490A] text-sm mt-0.5 flex-shrink-0" />
              <p className="text-sm text-orange-100/60 leading-relaxed">
                Jl. Contoh No. 123, Kelurahan Sukamaju,<br />
                Kecamatan Rasa Enak, Kota Snackville,<br />
                Jawa Barat 12345
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <FaPhone className="text-[#C8490A] text-sm flex-shrink-0" />
              <a href="tel:+6281275620808" className="text-sm text-orange-100/60 hover:text-white transition-colors">
                +62 812 7562 0808
              </a>
            </div>
            <div className="flex gap-3 items-center">
              <FaEnvelope className="text-[#C8490A] text-sm flex-shrink-0" />
              <a href="mailto:info@lenisnacks.com" className="text-sm text-orange-100/60 hover:text-white transition-colors">
                info@lenisnacks.com
              </a>
            </div>
          </div>
        </div>

      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-orange-100/40">
            &copy; {new Date().getFullYear()} LeniSnacks. All rights reserved.
          </p>
          <p className="text-xs text-orange-100/40">Made with ❤️ in Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
