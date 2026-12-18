import React from 'react'
import Layout from '../components/layout'
import SEO from '../components/seo'
import Hero from '../components/template-parts/Hero'
import ContactForm from '../components/template-parts/ContactForm'

function contact() {
    return (
        <Layout>
            <Hero slug='page-contact' />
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
