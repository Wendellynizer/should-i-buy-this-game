/** @type {import('next').NextConfig} */
const nextConfig = {
  // experimental: {
  //   appDir: true,
  // },
  images: {
    domains: [
      'steamcdn-a.akamaihd.net',
      'img.youtube.com',
      'shared.akamai.steamstatic.com'
    ],
  },
}

module.exports = nextConfig