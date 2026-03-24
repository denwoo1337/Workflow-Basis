import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Für statischen Hostinger-Export: output: 'export' aktivieren
  // output: 'export',
  images: {
    // Bei output: 'export' müssen Bilder unoptimiert sein:
    // unoptimized: true,
    remotePatterns: [],
  },
}

export default nextConfig
