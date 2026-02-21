import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  // Agar Server Actions bo‘yicha "allowedOrigins" kabi xato chiqsa,
  // pastdagi blokni ochib qo‘shasan (hamma Next versiyada type mos kelavermaydi).
  //
  // experimental: {
  //   serverActions: {
  //     // reverse proxy / custom domain bo‘lsa shu yerga yoziladi
  //     // allowedOrigins: ["your-domain.com", "*.your-domain.com"],
  //   },
  // },
};

export default nextConfig;