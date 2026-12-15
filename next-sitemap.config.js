// next-sitemap.js
module.exports = {
  siteUrl: `https://chelzoo.ru`,
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: [`*`, `/map`],
  robotsTxtOptions: {
    policies: [
      process.env.ENABLE_SEO_INDEXING === `true` ? {
        userAgent: `*`,
        disallow: [`/components`, `/map`],
      } : {
        userAgent: `*`,
        disallow: `/`,
      },
    ],
    ...(process.env.ENABLE_SEO_INDEXING === `true` && {
      additionalSitemaps: [`https://chelzoo.ru/api/get-sitemap`],
    }),
  },
};
