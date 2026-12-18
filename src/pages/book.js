import * as React from 'react'
import { graphql } from 'gatsby'
// import { Link } from "gatsby"
// import { StaticImage } from "gatsby-plugin-image"

import Layout from '../components/layout'
import BookingForm from '../components/template-parts/BookingForm'
import SEO from '../components/seo'

import Hero from '../components/template-parts/Hero'

const Book = ({ data }) => {
    return (
        <Layout>
            <Hero slug='page-book' hero={data?.hero} />
            <BookingForm />
        </Layout>
    )
}
export default Book

export function Head() {
    return (
        <SEO
            title='Book a Table'
            description='Reserve your table online for an unforgettable dining experience.'
            pathname='/book'
        />
    )
}

export const query = graphql`
    query {
        hero: contentfulHero(slug: { eq: "page-book" }) {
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
