/** @type {import('next').NextConfig} */
const nextConfig = {
  // 基础配置
  reactStrictMode: false, // 暂时禁用以减少内存使用
  
  // 禁用实验性功能
  experimental: {},
  
  // 简化图片配置
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 1080, 1920],
    imageSizes: [16, 32, 64, 128],
  },
};

module.exports = nextConfig;