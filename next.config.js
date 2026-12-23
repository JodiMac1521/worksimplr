/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/project-library.html', destination: '/project-library', permanent: false },
      { source: '/privacy', destination: '/privacy-policy', permanent: true },
    ];
  },
};
module.exports = nextConfig;
