import * as React from 'react'
import { graphql } from 'gatsby'
// import { Link } from "gatsby"
// import { StaticImage } from "gatsby-plugin-image"

import Layout from '../components/layout'
import SEO from '../components/seo'

import Hero from '../components/template-parts/Hero'
import Popular from '../components/template-parts/Popular'
import RecentBlog from '../components/template-parts/RecentBlog'
import Offer from '../components/layout/Offer'
import Reservation from '../components/layout/Reservation'

const Home = ({ data }) => {
    return (
        <Layout>
            <Hero slug='page-home' hero={data?.hero} />
            <Popular />
            <Offer />
            <Reservation />
            <RecentBlog />
        </Layout>
    )
}
export default Home

export function Head() {
    return (
        <SEO
            title='Home'
            description='Welcome to our restaurant — explore our menu, book a table, and read the latest news from our kitchen.'
            pathname='/'
        />
    )
}

export const query = graphql`
    query {
        hero: contentfulHero(slug: { eq: "page-home" }) {
            slug
            title
            content {
                content
            }
            heroSlider {
                id
                gatsbyImageData
            }
        }
    }
`
