/** @type {import('next').NextConfig} */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

function hashDir(dir) {
  if (!existsSync(dir)) {
    console.warn(`[amir-map] folder not found: ${dir}`);
    return "missing";
  }

  const hash = createHash("sha256");

  for (const name of readdirSync(dir, { recursive: true }).sort()) {
    const path = join(dir, name);
    if (statSync(path).isFile()) {
      hash.update(name).update(readFileSync(path));
    }
  }

  return hash.digest("hex").slice(0, 10);
}

const amirMapHash = (folder) =>
  hashDir(join(process.cwd(), "public/amir-map", folder));

const nextConfig = {
  devIndicators: false,

  async rewrites() {
    return [
      { 
        source: "/_v/:hash/amir-map/:path*",
        destination: "/amir-map/:path*"
      },
    ];
  },
  
  // https://nextjs.org/docs/pages/api-reference/config/next-config-js/headers
  async headers() {
    return [
      // Icons are not cached by default, so we do it manually
      {
        source: "/(apple-touch-icon|favicon-96x96.png|favicon.ico|favicon.svg|web-app-manifest-192x192.png|web-app-manifest-512x512.png|site.webmanifest)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable"
          }
        ]
      },

      {
        source: "/amir-map/:path*",
        headers: [{
          key: "Cache-Control",
          value: "public, no-cache"
        }],
      },
      {
        source: "/amir-map/maplibre/:path*",
        headers: [{
          key: "Cache-Control",
          value: "public, max-age=604800"
        }],
      }, 
       {
        source: "/amir-map/fonts/:path*",
        headers: [{
          key: "Cache-Control",
          value: "public, max-age=604800"
        }],
      }, 
      {
        source: "/_v/:hash/amir-map/:path*",
        headers: [{
          key: "Cache-Control",
          value: "public, max-age=604800, immutable" 
        }],
      },

      {
        source: '/(.*)',
        headers: [
          // 1. CORS headers:

          // Indicates whether the browser should include credentials, such as cookies or HTTP authentication, in the cross-origin request
          {
            key: "Access-Control-Allow-Credentials",
            value: "false",
          },

          // Specifies the origin that has access to the resource
          {
            key: "Access-Control-Allow-Origin",
            value: process.env.NODE_ENV === "production"
              ? process.env.CORS_ORIGIN
              : process.env.CORS_ORIGIN || "http://localhost:3000",
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, OPTIONS",
          },

          // Indicates how the browser should handle opening new windows and tabs in the context of cross-origin requests
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },


          // 2. Security headers:

          // Prevents the site from being opened in an <iframe> (protection against clickjacking)
          {
            key: 'X-Frame-Options',
            value: "SAMEORIGIN",
          },

          // Prevents MIME-sniffing (e.g., ensuring HTML is not treated as JS)
          {
            key: 'X-Content-Type-Options',
            value: "nosniff",
          },

          // Controls what data goes into the Referer header
          {
            key: 'Referrer-Policy',
            value: "no-referrer",
          },

          // Block access to browser features and APIs
          {
            key: 'Permissions-Policy',
            value: "interest-cohort=(), camera=(), microphone=(), geolocation=(self), fullscreen=(self \"https://vk.ru\" \"https://vkvideo.ru\"), payment=(), usb=(), accelerometer=(), display-capture=(), gyroscope=(), magnetometer=(), midi=(), picture-in-picture=(self), xr-spatial-tracking=()",
          }
        ]
      }
    ]
  },

  async redirects() {
    const documentPaths = [
      '/articles/info/documents',
      '/articles/rekvizity-zooparka',
      '/articles/info/tasks',
      '/articles/info/plans',
      '/articles/info/orders',
      '/articles/info/activities',
      '/articles/info/purchases',
      '/articles/info/trades',
      '/articles/info/reports'
    ];

    const documentRedirects = documentPaths.map((path) => ({
      source: path,
      destination: '/documents',
      permanent: false,
    }));

    return [
      {
        source: '/news/newsitems',
        destination: '/news',
        permanent: false,
      },
      {
        source: '/news/archive',
        destination: '/news',
        permanent: false,
      },
      {
        source: '/articles/rules2022',
        destination: '/visiting-rules',
        permanent: false,
      },
      {
        source: '/services/zoo/lgoty-na-poseshenie-zooparka',
        destination: '/discounts',
        permanent: false,
      },
      {
        source: '/services/zoo/detskij-kontaktnyj-zoopark',
        destination: '/contact-zoo',
        permanent: false,
      },
      {
        source: '/services/zoo',
        destination: '/',
        permanent: false,
      },
      ...documentRedirects
    ]
  },

  reactStrictMode: true,
  output: "standalone",

  env: {
    APP_ENV: process.env.APP_ENV,
    FRONTEND_URL: process.env.FRONTEND_URL || process.env.CORS_ORIGIN,
    CDN_DOMAIN: process.env.CDN_DOMAIN,
    CDN_ENABLED: process.env.CDN_ENABLED,
    AMIR_MAP_IMAGES_HASH: amirMapHash("images"),
    AMIR_MAP_TILES_HASH: amirMapHash("tiles"),
    AMIR_MAP_DATA_HASH: amirMapHash("data"),
  },

  ...(process.env.CDN_ENABLED === 'true' && process.env.CDN_DOMAIN && {
    // https://nextjs.org/docs/app/api-reference/config/next-config-js/assetPrefix
    // asset prefix for JavaScript and CSS files that it loads from /_next/
    assetPrefix: `https://${process.env.CDN_DOMAIN}`
  }),

  // https://nextjs.org/docs/app/api-reference/config/next-config-js/optimizePackageImports
  experimental: {
    optimizePackageImports: [
      'clsx',
      'dayjs',
      'plyr-react',
      'react-markdown',
      'axios'
    ]
  },

  images: {
    ...(process.env.CDN_ENABLED === 'true' && process.env.CDN_DOMAIN && {
      // https://nextjs.org/docs/app/api-reference/components/image#domains
      domains: [process.env.CDN_DOMAIN],
      path: `https://${process.env.CDN_DOMAIN}/_next/image`
    }),

    // lifetime in seconds for cached optimized images
    // https://nextjs.org/docs/pages/api-reference/components/image#minimumcachettl
    // 7 days
    minimumCacheTTL: 604800,
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'http',
        hostname: 'minio-s3',
      },
      {
        protocol: 'https',
        hostname: 'storage.yandexcloud.net',

        // Todo: need specify production bucket name 
        // pathname: '/bucketName/**',
      },
      ...(process.env.CDN_ENABLED === 'true' && process.env.CDN_DOMAIN ? [
        {
          protocol: 'https',
          hostname: process.env.CDN_DOMAIN,
          pathname: '/_next/**'
        }
      ] : [])
    ]
  }
};

export default nextConfig;
