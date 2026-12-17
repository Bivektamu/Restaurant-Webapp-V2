import React from 'react'
import { useStaticQuery, graphql } from 'gatsby'

import BackgroundImage from 'gatsby-background-image'
import { Link } from 'gatsby'

function Reservation() {
    const data = useStaticQuery(graphql`
        query RerservationQuery {
            allContentfulSection(filter: { slug: { eq: "reservation" } }) {
                edges {
                    node {
                        title
                        heading
                        featuredImage {
                            fluid {
                                tracedSVG
                                srcWebp
                                srcSetWebp
                                aspectRatio
                                sizes
                                src
                                srcSet
                            }
                        }
                    }
                }
            }
        }
    `)

    const node = data.allContentfulSection?.edges?.[0]?.node
    if (!node) return null

    const { title, heading, featuredImage } = node

    const content = (
        <div className='wrapper'>
            <h3>{title}</h3>
            <h2 className='heading'>{heading}</h2>
            <Link to='/book'>
                <button className='button'>Book Table</button>
            </Link>
        </div>
    )

    const fluid = featuredImage?.fluid

    if (!fluid) {
        return <section id='reservation'>{content}</section>
    }

    return (
        <BackgroundImage
            Tag='section'
            id='reservation'
            fluid={fluid}
            alt={title}
        >
            {content}
        </BackgroundImage>
    )
}

export default Reservation
