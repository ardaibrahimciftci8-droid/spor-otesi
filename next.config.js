/** @type {import('next').NextConfig} */
const nextConfig = {
  // Strict mode: React'ın olası sorunları erken yakalamasını sağlar.
  reactStrictMode: true,
  
  // Transpiling: Node.js'in eski sürümleriyle uyumsuz olan bazı modern kütüphanelerin
  // (özellikle Firebase ve Undici) Next.js tarafından düzgünce işlenmesini sağlar.
  transpilePackages: ['undici', 'firebase', '@firebase/auth'],
}

module.exports = nextConfig