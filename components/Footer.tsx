"use client";

import Link from 'next/link'
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ]

  const footerLinks = {
    platform: [
      { name: 'Hakkımızda', href: '/hakkimizda' },
      { name: 'İletişim', href: '/iletisim' },
      { name: 'Gizlilik Politikası', href: '/gizlilik' },
      { name: 'Kullanım Şartları', href: '/kullanim-sartlari' },
    ],
    kategoriler: [
      { name: 'Futbol', href: '/kategori/futbol' },
      { name: 'Basketbol', href: '/kategori/basketbol' },
      { name: 'Tenis', href: '/kategori/tenis' },
      { name: 'Diğer', href: '/kategori/diger' },
    ],
  }

  return (
    <footer className="bg-primary-gray border-t border-primary-gray-light mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo ve Açıklama */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold font-montserrat text-primary-accent mb-4">
              Spor Ötesi
            </h3>
            <p className="text-gray-400 text-sm max-w-md">
              Vizyoner spor platformu. Spor dünyasının ötesine geçin, haberler, 
              analizler ve tribün sohbetleriyle sporun kalbinde olun.
            </p>
          </div>

          {/* Platform Linkleri */}
          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kategoriler */}
          <div>
            <h4 className="text-white font-semibold mb-4">Kategoriler</h4>
            <ul className="space-y-2">
              {footerLinks.kategoriler.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sosyal Medya ve Copyright */}
        <div className="mt-8 pt-8 border-t border-primary-gray-light flex flex-col sm:flex-row justify-between items-center">
          <div className="flex space-x-4 mb-4 sm:mb-0">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-gray-400 hover:text-primary-accent transition-colors"
                >
                  <Icon size={20} />
                </a>
              )
            })}
          </div>
          <p className="text-gray-400 text-sm">
            © {currentYear} Spor Ötesi. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  )
}

