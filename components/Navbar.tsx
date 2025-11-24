"use client"; // Linklerin çalışması için zorunludur

import Link from 'next/link';

// Tüm menü linklerini tanımlıyoruz
const links = [
  { href: '/', label: 'Anasayfa' },
  { href: '/analizler', label: 'Analizler' },
  { href: '/egzersiz', label: 'Egzersiz Takibi' },
  { href: '/videolar', label: 'Video Kütüphanesi' }, // <-- Son Eklenen
  { href: '/yoga', label: 'Yoga & Meditasyon' },
  { href: '/tribun', label: 'Tribün' }, 
  { href: '/admin', label: 'Admin (Yönetim)' },
  { href: '/giris', label: 'Giriş Yap' },
];

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 border-b border-yellow-500">
      <div className="flex justify-between items-center container mx-auto">
        
        {/* Logo/Site Adı */}
        <Link href="/" className="text-xl font-bold text-yellow-500">
          Spor Ötesi
        </Link>
        
        {/* Menü Linkleri */}
        <div className="space-x-4 flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-yellow-500 transition duration-200">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}