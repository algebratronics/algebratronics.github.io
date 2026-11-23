/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build a fully static site into ./out for GitHub Pages
  output: "export",
  // GitHub Pages serves folder/index.html, so every route ends with a slash
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
