import React from 'react'
import { GatsbyImage } from 'gatsby-plugin-image'
import { Link } from 'gatsby'

const httpSocialLink = (href, label, icon) => {
    if (typeof href !== 'string' || !href.trim()) return null

    try {
        const url = new URL(href.trim())
        if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    } catch {
        return null
    }

    return { href: href.trim(), label, icon }
}

const getSocialLinks = ({
    facebookPage,
    twitterPage,
    instagramPage,
    skypeId,
}) => {
    const links = [
        httpSocialLink(facebookPage, 'Facebook', 'fab fa-facebook-f'),
        httpSocialLink(twitterPage, 'Twitter', 'fab fa-twitter'),
        httpSocialLink(instagramPage, 'Instagram', 'fab fa-instagram'),
    ].filter(Boolean)

    const skype = typeof skypeId === 'string' ? skypeId.trim() : ''
    if (skype) {
        links.push({
            href: `skype:${encodeURIComponent(skype)}?chat`,
            label: 'Skype',
            icon: 'fab fa-skype',
        })
    }

    return links
}

function Card({ slug, items }) {
    const cards = items.map(item => {
        const { id, menuName, featuredImage, description } = item.node

        let cardTitle = menuName
        let cardInfo = description && description.description
        let link
        let socialLinks

        if (slug === 'recent-news') {
            const { title } = item.node

            cardTitle = title
            link = item.node.slug
        }

        if (slug === 'chefs') {
            const {
                jobTitle,
                name,
                facebookPage,
                twitterPage,
                instagramPage,
                skypeId,
            } = item.node
            cardTitle = name
            cardInfo = jobTitle

            const links = getSocialLinks({
                facebookPage,
                twitterPage,
                instagramPage,
                skypeId,
            })

            if (links.length > 0) {
                socialLinks = (
                    <div className='social-links'>
                        {links.map(({ href, label, icon }) => (
                            <a
                                key={label}
                                href={href}
                                aria-label={label}
                                target={
                                    href.startsWith('http')
                                        ? '_blank'
                                        : undefined
                                }
                                rel={
                                    href.startsWith('http')
                                        ? 'noopener noreferrer'
                                        : undefined
                                }
                            >
                                <i className={icon} aria-hidden='true'></i>
                            </a>
                        ))}
                    </div>
                )
            }
        }

        return (
            <div key={id}>
                {featuredImage?.gatsbyImageData && (
                    <GatsbyImage
                        className='block'
                        image={featuredImage.gatsbyImageData}
                        alt={cardTitle || ''}
                    />
                )}
                <div className='wrapper'>
                    <h2 className='title'>{cardTitle && cardTitle}</h2>
                    {cardInfo && <p>{cardInfo && cardInfo}</p>}

                    {link && (
                        <>
                            <div>
                                <Link to={`/blogs/${link}`}>Read More</Link>
                            </div>
                        </>
                    )}

                    {socialLinks && socialLinks}
                </div>
            </div>
        )
    })
    return <div className='grid-3'>{cards}</div>
}

export default Card
