import React from 'react'
import { useStaticQuery, graphql } from 'gatsby'
import Card from '../layout/Card'

function RecentBlog() {
    const data = useStaticQuery(graphql`
        query RecentNews {
            allContentfulSection(
                filter: { page: { eq: "Home" }, slug: { eq: "recent-news" } }
            ) {
                edges {
                    node {
                        slug
                        title
                        heading
                    }
                }
            }
            allContentfulPost(limit: 3) {
                edges {
                    node {
                        slug
                        id
                        title
                        featuredImage {
                            gatsbyImageData
                        }
                        content {
                            raw
                            references {
                                ... on ContentfulAsset {
                                    __typename
                                    contentful_id
                                    gatsbyImageData
                                }
                            }
                        }
                    }
                }
            }
        }
    `)

    // console.log(data);

    const recent = data.allContentfulPost.edges
    const section = data.allContentfulSection?.edges?.[0]?.node
    if (!section) return null

    const { title, heading, slug } = section

    return (
        <section id='blog'>
            <h5 className='small-heading'>{title}</h5>
            <h2 className='heading'>{heading}</h2>
            <Card slug={slug} items={recent} />
        </section>
    )
}

export default RecentBlog
