import React from 'react'
import { graphql } from 'gatsby'
import Layout from '../components/layout'
import SEO from '../components/seo'
import Hero from '../components/template-parts/Hero'
import ContactForm from '../components/template-parts/ContactForm'

function contact({ data }) {
    return (
        <Layout>
            <Hero slug='page-contact' hero={data?.hero} />
            <ContactForm />
        </Layout>
    )
}

export default contact

export function Head() {
    return (
        <SEO
            title='Contact Us'
            description='Get in touch with us for questions, feedback, or reservation enquiries.'
            pathname='/contact'
        />
    )
}

export const query = graphql`
    query {
        hero: contentfulHero(slug: { eq: "page-contact" }) {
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
