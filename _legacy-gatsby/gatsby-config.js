/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: `Karol Znojkiewicz`,
    siteUrl: `https://karolznojkiewicz.pl`,
    description: `Tworzę szybkie, responsywne strony w React i Gatsby. Ponad 5 lat doświadczenia. Portfolio: m.in. CEEA Poznań. Kontakt: Poznań i Almere.`,
  },
  plugins: [
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Karol Znojkiewicz`,
        short_name: `Karol Z.`,
        start_url: `/`,
        background_color: `#eef2ec`,
        theme_color: `#2f5d45`,
        display: `minimal-ui`,
        icon: `src/images/logo/Logo-karolznojkiewicz.png`,
        lang: `pl`,
      },
    },
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    `gatsby-plugin-postcss`,
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        excludes: [`/kontakt`, `/404`, `/404.html`, `/dev-404-page/`],
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images/`,
      },
    },
  ],
};
