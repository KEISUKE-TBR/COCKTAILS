/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静的ファイルとして out/ に書き出す（Cloudflare Pages 用）
  output: 'export',
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BUILD_TIME: new Date().toISOString(),
  },
}

module.exports = nextConfig

