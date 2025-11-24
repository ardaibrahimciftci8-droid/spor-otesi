"use client";

import { motion } from 'framer-motion'
import { Calendar, User } from 'lucide-react'

// Örnek haber verileri
const sampleNews = [
  {
    id: 1,
    title: 'Futbol Dünyasında Yeni Transfer Dönemi Başladı',
    excerpt: 'Büyük kulüpler yeni sezon için transfer planlarını açıkladı. Detaylar...',
    category: 'Futbol',
    author: 'Ahmet Yılmaz',
    date: '15 Mayıs 2024',
    image: '/api/placeholder/400/250',
  },
  {
    id: 2,
    title: 'Basketbol Ligi Playoff Serisi Başlıyor',
    excerpt: 'Sezonun en heyecanlı anları geliyor. Playoff eşleşmeleri belli oldu.',
    category: 'Basketbol',
    author: 'Mehmet Demir',
    date: '14 Mayıs 2024',
    image: '/api/placeholder/400/250',
  },
  {
    id: 3,
    title: 'Tenis Turnuvasında Şampiyonluk Mücadelesi',
    excerpt: 'Dünya sıralamasının zirvesindeki oyuncular final için hazırlanıyor.',
    category: 'Tenis',
    author: 'Ayşe Kaya',
    date: '13 Mayıs 2024',
    image: '/api/placeholder/400/250',
  },
  {
    id: 4,
    title: 'Spor Teknolojilerinde Yeni Dönem',
    excerpt: 'Yapay zeka ve veri analitiği spor dünyasını nasıl değiştiriyor?',
    category: 'Teknoloji',
    author: 'Can Özkan',
    date: '12 Mayıs 2024',
    image: '/api/placeholder/400/250',
  },
  {
    id: 5,
    title: 'Olimpiyat Hazırlıkları Hızlandı',
    excerpt: 'Türkiye olimpiyat takımı son hazırlıklarını tamamlıyor.',
    category: 'Olimpiyat',
    author: 'Zeynep Arslan',
    date: '11 Mayıs 2024',
    image: '/api/placeholder/400/250',
  },
  {
    id: 6,
    title: 'Genç Yeteneklerin Yükselişi',
    excerpt: 'Türk sporunda yeni nesil yıldızlar parlamaya başladı.',
    category: 'Genel',
    author: 'Burak Şahin',
    date: '10 Mayıs 2024',
    image: '/api/placeholder/400/250',
  },
]

export default function NewsGrid() {
  return (
    <section className="py-16 bg-primary-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-montserrat mb-4">
            <span className="text-white">Son </span>
            <span className="text-primary-accent">Haberler</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Spor dünyasından en güncel haberler ve gelişmeler
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleNews.map((news, index) => (
            <motion.article
              key={news.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-primary-gray rounded-lg overflow-hidden border border-primary-gray-light hover:border-primary-accent transition-all duration-300 hover:shadow-lg hover:shadow-primary-accent/20 group cursor-pointer"
            >
              <div className="relative h-48 bg-primary-gray-light">
                <div className="absolute inset-0 bg-gradient-to-t from-primary-gray to-transparent opacity-50"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary-accent text-primary-dark text-xs font-semibold rounded-full">
                    {news.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-primary-accent transition-colors line-clamp-2">
                  {news.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {news.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <User size={14} />
                    <span>{news.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{news.date}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

