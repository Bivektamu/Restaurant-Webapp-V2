import * as React from 'react'
import { graphql } from 'gatsby'
// import { Link } from "gatsby"
// import { StaticImage } from "gatsby-plugin-image"

import Layout from '../components/layout'
import SEO from '../components/seo'

import Hero from '../components/template-parts/Hero'
import Reservation from '../components/layout/Reservation'
import Menus from '../components/template-parts/Menus'

const Menu = ({ data }) => {
    return (
        <Layout>
            <Hero slug='page-menu' hero={data?.hero} />
            <Menus />
            <Reservation />
        </Layout>
    )
}
export default Menu

export function Head() {
    return (
        <SEO
            title='Menu'
            description='Explore our menu of fresh, seasonal dishes prepared by our chefs.'
            pathname='/menu'
        />
    )
}

export const query = graphql`
    query {
        hero: contentfulHero(slug: { eq: "page-menu" }) {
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
