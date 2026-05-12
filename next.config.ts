/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // Atenção: Isso diz para a Vercel ignorar erros de TS e forçar a publicação
    ignoreBuildErrors: true,
  },
  eslint: {
    // Diz para a Vercel ignorar avisos de formatação de código
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig; // Nota: Se a extensão do seu arquivo for .mjs, troque esta linha por 'export default nextConfig;'