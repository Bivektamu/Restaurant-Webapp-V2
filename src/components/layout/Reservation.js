import React from 'react'
import { useStaticQuery, graphql } from 'gatsby'

import { BgImage } from 'gbimage-bridge'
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
                            gatsbyImageData(layout: FULL_WIDTH)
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

    const image = featuredImage?.gatsbyImageData

    if (!image) {
        return <section id='reservation'>{content}</section>
    }

    return (
        <BgImage Tag='section' id='reservation' image={image} alt={title}>
            {content}
        </BgImage>
    )
}

export default Reservation
