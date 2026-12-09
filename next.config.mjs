/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/ru", permanent: false }];
  },
  // The order endpoint reads product files at request time.
  outputFileTracingIncludes: {
    "/api/order": ["./content/products/**/*.json"],
  },
};
export default nextConfig;
