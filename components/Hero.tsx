"use client";

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary-gray to-primary-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-montserrat mb-6"
          >
            <span className="text-white">Sporun </span>
            <span className="text-primary-accent">Ötesine</span>
            <span className="text-white"> Geç</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-8"
          >
            Vizyoner spor platformu. En güncel haberler, derinlemesine analizler 
            ve canlı tribün sohbetleriyle spor dünyasının kalbinde olun.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/analizler"
              className="group inline-flex items-center px-8 py-3 bg-primary-accent text-primary-dark font-semibold rounded-lg hover:bg-opacity-90 transition-all duration-200 hover:scale-105"
            >
              Analizleri Keşfet
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              href="/tribun"
              className="inline-flex items-center px-8 py-3 border-2 border-primary-accent text-primary-accent font-semibold rounded-lg hover:bg-primary-accent hover:text-primary-dark transition-all duration-200"
            >
              Tribüne Katıl
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Dekoratif Elementler */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-accent opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-accent opacity-5 rounded-full blur-3xl"></div>
      </div>
    </section>
  )
}

