const { withContentlayer } = require("next-contentlayer");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "images.unsplash.com",
      "pbs.twimg.com",
      "avatars.githubusercontent.com",
      "user-images.githubusercontent.com",
    ],
  },
};

module.exports = withContentlayer(nextConfig);
