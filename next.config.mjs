/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/work", destination: "/projects", permanent: false },
      { source: "/services", destination: "/resume", permanent: false },
    ];
  },
};

export default nextConfig;
