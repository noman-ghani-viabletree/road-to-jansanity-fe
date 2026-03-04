/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    webpack(config) {
      config.module.rules.push({
        test: /\.svg$/,
        use: [{loader: '@svgr/webpack', options: {icon: true}}],
      });
      return config;
    },
    images: {
      domains: ["res.cloudinary.com"],
    },
  };
  
  export default nextConfig;