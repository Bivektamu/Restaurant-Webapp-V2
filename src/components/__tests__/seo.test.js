import React from 'react'
import { render, waitFor } from '@testing-library/react'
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

const metaContent = (attribute, key) => {
    const element = document.head.querySelector(`meta[${attribute}="${key}"]`)
    return element ? element.getAttribute('content') : null
}

const canonicalHref = () => {
    const element = document.head.querySelector('link[rel="canonical"]')
    return element ? element.getAttribute('href') : null
}

describe('SEO', () => {
    beforeEach(() => {
        useStaticQuery.mockReset()
        mockSiteQuery()
    })

    it('emits canonical, og:url and absolute share image tags for a route', async () => {
        render(
            <SEO title='Menu' description='Menu description' pathname='/menu' />
        )

        await waitFor(() => {
            expect(canonicalHref()).toBe(`${SITE_URL}/menu`)
        })

        expect(document.title).toBe('Menu | Restaurant Web App')
        expect(metaContent('name', 'description')).toBe('Menu description')
        expect(metaContent('property', 'og:title')).toBe('Menu')
        expect(metaContent('property', 'og:description')).toBe(
            'Menu description'
        )
        expect(canonicalHref()).toBe(`${SITE_URL}/menu`)
        expect(metaContent('property', 'og:url')).toBe(`${SITE_URL}/menu`)
        expect(metaContent('property', 'og:image')).toBe(
            `${SITE_URL}/og-image.png`
        )
        expect(metaContent('name', 'twitter:card')).toBe('summary_large_image')
        expect(metaContent('name', 'twitter:image')).toBe(
            `${SITE_URL}/og-image.png`
        )
        expect(metaContent('name', 'twitter:title')).toBe('Menu')
    })

    it('normalizes root and nested paths for canonical URLs', async () => {
        const { unmount } = render(<SEO title='Home' pathname='/' />)

        await waitFor(() => {
            expect(canonicalHref()).toBe(`${SITE_URL}/`)
        })
        unmount()

        render(
            <SEO title='Post' pathname='/blogs/kitchen-stories/?ref=home#top' />
        )

        await waitFor(() => {
            expect(canonicalHref()).toBe(`${SITE_URL}/blogs/kitchen-stories`)
        })
        expect(metaContent('property', 'og:url')).toBe(
            `${SITE_URL}/blogs/kitchen-stories`
        )
    })

    it('strips a trailing slash from a configured siteUrl', async () => {
        mockSiteQuery({ siteUrl: 'https://example.com/' })

        render(<SEO title='About' pathname='/about' />)

        await waitFor(() => {
            expect(canonicalHref()).toBe('https://example.com/about')
        })
        expect(metaContent('property', 'og:image')).toBe(
            'https://example.com/og-image.png'
        )
    })

    it('omits canonical and og:url when no pathname is provided', async () => {
        render(<SEO title='404: Not found' />)

        await waitFor(() => {
            expect(metaContent('property', 'og:image')).toBe(
                `${SITE_URL}/og-image.png`
            )
        })
        expect(canonicalHref()).toBeNull()
        expect(metaContent('property', 'og:url')).toBeNull()
    })
})
