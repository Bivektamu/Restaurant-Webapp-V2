import * as React from 'react'
import { graphql } from 'gatsby'
// import { Link } from "gatsby"
// import { StaticImage } from "gatsby-plugin-image"

import Layout from '../components/layout'
import SEO from '../components/seo'

import Hero from '../components/template-parts/Hero'
import Chefs from '../components/template-parts/Chefs'
import Reservation from '../components/layout/Reservation'
import Testimonials from '../components/template-parts/Testimonials'

const About = ({ data }) => {
    return (
        <Layout>
            <Hero slug='page-about' hero={data?.hero} />
            <Chefs />
            <Testimonials />
            <Reservation />
        </Layout>
    )
}
export default About

export function Head() {
    return (
        <SEO
            title='About Us'
            description='Meet our chefs and discover the story and people behind our restaurant.'
            pathname='/about'
        />
    )
}

export const query = graphql`
    query {
        hero: contentfulHero(slug: { eq: "page-about" }) {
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
