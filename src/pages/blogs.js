import * as React from 'react'
import { graphql } from 'gatsby'
// import { StaticImage } from "gatsby-plugin-image"

import Layout from '../components/layout'
import SEO from '../components/seo'

import Reservation from '../components/layout/Reservation'
import Hero from '../components/template-parts/Hero'
import Card from '../components/layout/Card'

const Blogs = ({ data: { blogs, hero } }) => {
    return (
        <Layout>
            <Hero slug='page-blogs' hero={hero} />
            <section id='blog'>
                <h2 className='heading'>Recent Blogs</h2>
                <Card slug='recent-news' items={blogs.edges} />
            </section>
            <Reservation />
        </Layout>
    )
}
export default Blogs

export function Head() {
    return (
        <SEO
            title='Blogs'
            description='Read the latest news, stories, and updates from our restaurant kitchen.'
            pathname='/blogs'
        />
    )
}

export const query = graphql`
    query {
        hero: contentfulHero(slug: { eq: "page-blogs" }) {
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
        blogs: allContentfulPost {
            edges {
                node {
                    slug
                    id
                    title
                    content {
                        raw
                    }
                    featuredImage {
                        gatsbyImageData
                    }
                }
            }
        }
    }
`
