/** @type {import('next').NextConfig} */
const nextConfig = {
  // Our own 404: the root layout sits under [lang], so Next needs a separate file for it.
  experimental: { globalNotFound: true },
  async redirects() {
    return [{ source: "/", destination: "/ru", permanent: false }];
  },
  // The order endpoint reads product files at request time.
  outputFileTracingIncludes: {
    "/api/order": ["./content/products/**/*.json"],
  },
};
export default nextConfig;
