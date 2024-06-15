require("dotenv").config()
/**
 * @type {import('gatsby').GatsbyConfig}
 */

module.exports = {
  siteMetadata: {
    title: `Porfolio`,
    siteUrl: `https://www.karolznojkiewicz.pl`,
  },
  plugins: [
    {
      resolve: `gatsby-plugin-google-fonts`,
      options: {
        fonts: [
          `Montserrat:300,400,700`,
          `Raleway Dots:400`,
        ],
        display: 'swap'
      }
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Karol Znojkiewicz`,
        short_name: `Karol Znojkiewicz`,
        start_url: `/`,
        background_color: `#ffffff`,
        theme_color: `#663399`,
        display: `minimal-ui`,
        icon: `src/images/logo/Logo-karolznojkiewicz-white.png`,
        icons: [
          {
            src: `favicon-16x16.png`,
            sizes: `16x16`,
            type: `image/png`,
          },
          {
            src: `favicon-32x32.png`,
            sizes: `32x32`,
            type: `image/png`,
          },
          {
            src: `apple-touch-icon.png`,
            sizes: `180x180`,
            type: `image/png`,
          },
          {
            src: `android-chrome-192x192.png`,
            sizes: `192x192`,
            type: `image/png`,
          },
          {
            src: `android-chrome-512x512.png`,
            sizes: `512x512`,
            type: `image/png`,
          },
        ],
      },
    },
    {
      resolve: "gatsby-source-datocms",
      options: {
        apiToken: process.env.GATSBY_DATOCMS_API,
      },
    },
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
    "gatsby-plugin-postcss",
    // "gatsby-plugin-google-gtag",
    "gatsby-plugin-sitemap",
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "images",
        path: "./src/images/",
      },
      __key: "images",
    },
    
    // Comment out the entire gatsby-plugin-google-gtag configuration
    /*
  {
    resolve: `gatsby-plugin-google-gtag`,
    options: {
      trackingIds: [
        "GA-TRACKING_ID",
        "AW-CONVERSION_ID",
        "DC-FLOODIGHT_ID",
      ],
      gtagConfig: {
        optimize_id: "OPT_CONTAINER_ID",
        anonymize_ip: true,
        cookie_expires: 0,
      },
      pluginConfig: {
        // ...
      },
    },
  },
  */
  ],
};
