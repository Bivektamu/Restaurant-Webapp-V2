/**
 * SEO component that queries for data with
 *  Gatsby's useStaticQuery React hook
 *
 * See: https://www.gatsbyjs.com/docs/use-static-query/
 */

import * as React from 'react'
import PropTypes from 'prop-types'
import { useStaticQuery, graphql } from 'gatsby'

function normalizePathname(pathname) {
    if (!pathname || typeof pathname !== 'string') return null

    const pathOnly = pathname.split(/[?#]/)[0]
    if (!pathOnly) return null

    const withLeadingSlash = pathOnly.startsWith('/')
        ? pathOnly
        : `/${pathOnly}`
    return withLeadingSlash.replace(/\/+$/, '') || '/'
}

function SEO({ description = '', meta = [], title, pathname = '' }) {
    const { site } = useStaticQuery(
        graphql`
            query {
                site {
                    siteMetadata {
                        title
                        description
                        author
                        siteUrl
                    }
                }
            }
        `
    )

    const metaDescription = description || site.siteMetadata.description
    const defaultTitle = site.siteMetadata?.title
    const siteUrl = site.siteMetadata?.siteUrl?.replace(/\/+$/, '')
    const normalizedPathname = normalizePathname(pathname)
    const canonicalUrl =
        siteUrl && normalizedPathname ? `${siteUrl}${normalizedPathname}` : null
    const imageUrl = siteUrl ? `${siteUrl}/og-image.png` : null
    const metaTags = [
        {
            name: `description`,
            content: metaDescription,
        },
        {
            property: `og:title`,
            content: title,
        },
        {
            property: `og:description`,
            content: metaDescription,
        },
        {
            property: `og:type`,
            content: `website`,
        },
        {
            name: `twitter:card`,
            content: `summary_large_image`,
        },
        {
            name: `twitter:creator`,
            content: site.siteMetadata?.author || ``,
        },
        {
            name: `twitter:title`,
            content: title,
        },
        {
            name: `twitter:description`,
            content: metaDescription,
        },
    ]

    if (canonicalUrl) {
        metaTags.push({
            property: `og:url`,
            content: canonicalUrl,
        })
    }

    if (imageUrl) {
        metaTags.push(
            {
                property: `og:image`,
                content: imageUrl,
            },
            {
                name: `twitter:image`,
                content: imageUrl,
            }
        )
    }

    return (
        <>
            <title>{defaultTitle ? `${title} | ${defaultTitle}` : title}</title>
            {metaTags.map((tag, index) => (
                <meta key={`${tag.property || tag.name}-${index}`} {...tag} />
            ))}
            {meta.map((tag, index) => (
                <meta key={`custom-${index}`} {...tag} />
            ))}
            {canonicalUrl && <link rel='canonical' href={canonicalUrl} />}
        </>
    )
}

SEO.propTypes = {
    description: PropTypes.string,
    meta: PropTypes.arrayOf(PropTypes.object),
    title: PropTypes.string.isRequired,
    pathname: PropTypes.string,
}

export default SEO
