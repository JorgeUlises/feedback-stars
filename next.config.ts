/** @type {import('next').NextConfig} */

import type { NextConfig } from "next";

const remoteHostNgrok = 'https://daydreamy-belkis-pietistical.ngrok-free.dev/api/v1/:path*';
const localHost = 'http://192.168.100.83:3000/:path*'

/*
const nextConfig = {

// 1. PLACE IT HERE AT THE ROOT LEVEL
  allowedDevOrigins: [
    remoteHost,
    localHost
  ],

  // Use Next.js's native assetPrefix or rewrite rules if needed, 
  // but for raw devServer HMR websocket overrides in Webpack:
  webpack: (config: { devServer: { webSocketServer?: any; }; }, { dev, isServer }: any) => {
    if (dev && !isServer) {
      // Ensure the devServer object exists on the config
      config.devServer = config.devServer || {};
      
      // Pass the WebSocket server options to the devServer instead of the root config
      config.devServer.webSocketServer = {
        options: {
          //host: remoteHost,
          host: localHost,
          port: port,
        },
      };
    }
    return config;
  },

};

module.exports = nextConfig;
*/

const nextConfig = {
   async rewrites() {
      return [
        {
        source: '/logo/:path*',
        destination: 'https://daydreamy-belkis-pietistical.ngrok-free.dev/public/:path*',
      },
        {
          source: '/api/proxy/:path*',
          destination: remoteHostNgrok,
        }
      ]
   },
   images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'daydreamy-belkis-pietistical.ngrok-free.dev',
        port: '',
        pathname: '/public/**',
      },
    ],
  },
 allowedDevOrigins: [
//     '192.168.100.83',
//     '192.168.100.83:3000', 
//     'localhost',
//     'localhost:3000',
//     'daydreamy-belkis-pietistical.ngrok-free.dev',
      '*.*.*.*',
      '*.*.*.*:3000'
   ],
     experimental: {
//     allowedOrigins: ['192.168.100.83', '192.168.100.83:3000', 'localhost:3000']
allowedOrigins: ['*.*.*.*', '*.*.*.*:3000']
   }

}
module.exports = nextConfig;