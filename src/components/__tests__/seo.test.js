import React from 'react'
import { render } from '@testing-library/react'
import { useStaticQuery } from 'gatsby'

import SEO from '../seo'

const SITE_URL = 'https://restaurantapp.netlify.app'

const siteMetadata = {
    title: 'Restaurant Web App',
    description: 'Site description',
    author: '@restaurant',
    siteUrl: SITE_URL,
}

const mockSiteQuery = overrides =>
    useStaticQuery.mockReturnValue({
        site: {
            siteMetadata: { ...siteMetadata, ...overrides },
        },
    })

const metaContent = (container, attribute, key) => {
    const element = container.querySelector(`meta[${attribute}="${key}"]`)
    return element ? element.getAttribute('content') : null
}

const canonicalHref = container => {
    const element = container.querySelector('link[rel="canonical"]')
    return element ? element.getAttribute('href') : null
}

const titleText = container => {
    const element = container.querySelector('title')
    return element ? element.textContent : null
}

describe('SEO', () => {
    beforeEach(() => {
        useStaticQuery.mockReset()
        mockSiteQuery()
    })

    it('emits canonical, og:url and absolute share image tags for a route', () => {
        const { container } = render(
            <SEO title='Menu' description='Menu description' pathname='/menu' />
        )

        expect(titleText(container)).toBe('Menu | Restaurant Web App')
        expect(metaContent(container, 'name', 'description')).toBe(
            'Menu description'
        )
        expect(metaContent(container, 'property', 'og:title')).toBe('Menu')
        expect(metaContent(container, 'property', 'og:description')).toBe(
            'Menu description'
        )
        expect(canonicalHref(container)).toBe(`${SITE_URL}/menu`)
        expect(metaContent(container, 'property', 'og:url')).toBe(
            `${SITE_URL}/menu`
        )
        expect(metaContent(container, 'property', 'og:image')).toBe(
            `${SITE_URL}/og-image.png`
        )
        expect(metaContent(container, 'name', 'twitter:card')).toBe(
            'summary_large_image'
        )
        expect(metaContent(container, 'name', 'twitter:image')).toBe(
            `${SITE_URL}/og-image.png`
        )
        expect(metaContent(container, 'name', 'twitter:title')).toBe('Menu')
    })

    it('normalizes root and nested paths for canonical URLs', () => {
        const first = render(<SEO title='Home' pathname='/' />)

        expect(canonicalHref(first.container)).toBe(`${SITE_URL}/`)
        first.unmount()

        const second = render(
            <SEO title='Post' pathname='/blogs/kitchen-stories/?ref=home#top' />
        )

        expect(canonicalHref(second.container)).toBe(
            `${SITE_URL}/blogs/kitchen-stories`
        )
        expect(metaContent(second.container, 'property', 'og:url')).toBe(
            `${SITE_URL}/blogs/kitchen-stories`
        )
    })

    it('strips a trailing slash from a configured siteUrl', () => {
        mockSiteQuery({ siteUrl: 'https://example.com/' })

        const { container } = render(<SEO title='About' pathname='/about' />)

        expect(canonicalHref(container)).toBe('https://example.com/about')
        expect(metaContent(container, 'property', 'og:image')).toBe(
            'https://example.com/og-image.png'
        )
    })

    it('omits canonical and og:url when no pathname is provided', () => {
        const { container } = render(<SEO title='404: Not found' />)

        expect(metaContent(container, 'property', 'og:image')).toBe(
            `${SITE_URL}/og-image.png`
        )
        expect(canonicalHref(container)).toBeNull()
        expect(metaContent(container, 'property', 'og:url')).toBeNull()
        expect(titleText(container)).toBe('404: Not found | Restaurant Web App')
    })

    it('appends custom meta tags', () => {
        const { container } = render(
            <SEO
                title='Menu'
                pathname='/menu'
                meta={[{ name: 'robots', content: 'noindex' }]}
            />
        )

        expect(metaContent(container, 'name', 'robots')).toBe('noindex')
    })
})
