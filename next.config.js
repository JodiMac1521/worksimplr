/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/project-library.html', destination: '/project-library', permanent: false },
    ];
  },
};
module.exports = nextConfig;
