/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  async redirects() {
    // Writing now lives on the home page; keep old links working.
    return [{ source: '/writing', destination: '/', permanent: false }]
  },
}

module.exports = nextConfig
