const dotenv = require('dotenv')

if (process.env.NODE_ENV !== 'production') {
    dotenv.config()
}

module.exports = {
    siteMetadata: {
        title: `Restaurant Web App`,
        description: `A modern restaurant website — explore our menu, book a table, and read the latest news from our kitchen.`,
        author: `Bivek Jang Gurung`,
        siteUrl: `https://restaurantapp.netlify.app`,
    },
    plugins: [
        {
            resolve: `gatsby-plugin-manifest`,
            options: {
                name: 'Restaurant Web App',
                short_name: 'RestaurantApp',
                display: 'standalone',
                icon: 'src/images/nav/logo.png',
            },
        },

        {
            resolve: 'gatsby-source-contentful',
            options: {
                spaceId: process.env.CONTENTFUL_SPACE_ID,
                accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
            },
        },
        {
            resolve: `gatsby-plugin-sitemap`,
            options: {
                excludes: [`/dev-404-page`, `/404`, `/404.html`],
            },
        },
        `gatsby-plugin-sass`,
        `gatsby-plugin-image`,
        {
            resolve: `gatsby-source-filesystem`,
            options: {
                name: `images`,
                path: `${__dirname}/src/images`,
            },
        },
        `gatsby-transformer-sharp`,
        `gatsby-plugin-sharp`,

        `gatsby-plugin-gatsby-cloud`,
    ],
}
