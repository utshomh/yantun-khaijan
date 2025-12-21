/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  redirects: async () => [
    {
      source: "/food/:id",
      destination: "/foods/:id",
      permanent: true,
    },
    {
      source: "/food-details/:id",
      destination: "/foods/:id",
      permanent: true,
    },
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.themealdb.com",
      },
      {
        protocol: "https",
        hostname: "randomuser.me",
      },
    ],
  },
};

export default nextConfig;
