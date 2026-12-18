import React from 'react'
import { render, screen } from '@testing-library/react'

import Header from '../header'
import Card from '../layout/Card'
import Blog from '../template-parts/Blog'

jest.mock('../layout', () => ({
    __esModule: true,
    default: ({ children }) =>
        require('react').createElement(
            'div',
            null,
            require('react').createElement('a', { id: 'blog-link' }),
            children
        ),
}))

jest.mock('../seo', () => () => null)

jest.mock('gatsby-source-contentful/rich-text', () => {
    const { BLOCKS } = require('@contentful/rich-text-types')

    return {
        renderRichText: (content, options) =>
            options.renderNode[BLOCKS.EMBEDDED_ASSET](content.embeddedNode),
    }
})

const gatsbyImageData = {
    layout: 'fixed',
    width: 100,
    height: 100,
    images: {},
}

const featuredImage = { gatsbyImageData }

describe('alt text', () => {
    it('names the logo link and marks the six nav icons decorative', () => {
        const { container } = render(<Header />)

        const logo = screen.getByRole('img', { name: 'Restaurant Web App' })
        expect(logo).toHaveAttribute('alt', 'Restaurant Web App')

        const navIcons = Array.from(container.querySelectorAll('img')).filter(
            img => img !== logo
        )
        expect(navIcons).toHaveLength(6)
        navIcons.forEach(icon => {
            expect(icon).toHaveAttribute('alt', '')
        })
    })

    it.each([
        [
            'menus',
            {
                menuName: 'Paneer Tikka',
                description: { description: 'Charred.' },
            },
            'Paneer Tikka',
        ],
        [
            'recent-news',
            { title: 'Kitchen Stories', slug: 'kitchen-stories' },
            'Kitchen Stories',
        ],
        ['chefs', { name: 'Asha', jobTitle: 'Head Chef' }, 'Asha'],
    ])(
        'Card (%s) describes its image with the item title',
        (slug, node, alt) => {
            render(
                <Card
                    slug={slug}
                    items={[{ node: { id: 'item-1', featuredImage, ...node } }]}
                />
            )

            expect(screen.getByTestId('gatsby-image')).toHaveAttribute(
                'alt',
                alt
            )
        }
    )

    it('Card falls back to empty alt when the item has no title', () => {
        render(
            <Card
                slug='menus'
                items={[{ node: { id: 'item-1', featuredImage } }]}
            />
        )

        expect(screen.getByTestId('gatsby-image')).toHaveAttribute('alt', '')
    })

    it('Blog describes the featured image with the post title', () => {
        render(
            <Blog
                data={{
                    blog: {
                        title: 'Kitchen Stories',
                        slug: 'kitchen-stories',
                        featuredImage,
                        content: null,
                    },
                }}
            />
        )

        expect(screen.getByTestId('gatsby-image')).toHaveAttribute(
            'alt',
            'Kitchen Stories'
        )
    })

    it('Blog describes embedded assets with the asset description or title', () => {
        render(
            <Blog
                data={{
                    blog: {
                        title: 'Post',
                        slug: 'post',
                        featuredImage: null,
                        content: {
                            embeddedNode: {
                                data: {
                                    target: {
                                        gatsbyImageData,
                                        title: 'Tasting menu',
                                        description: 'A plated tasting menu',
                                    },
                                },
                            },
                        },
                    },
                }}
            />
        )

        expect(screen.getByTestId('gatsby-image')).toHaveAttribute(
            'alt',
            'A plated tasting menu'
        )
    })

    it('Blog falls back from description to title to empty alt for embedded assets', () => {
        const renderAsset = target =>
            render(
                <Blog
                    data={{
                        blog: {
                            title: 'Post',
                            slug: 'post',
                            featuredImage: null,
                            content: {
                                embeddedNode: { data: { target } },
                            },
                        },
                    }}
                />
            )

        const withTitle = renderAsset({
            gatsbyImageData,
            title: 'Tasting menu',
        })
        expect(screen.getByTestId('gatsby-image')).toHaveAttribute(
            'alt',
            'Tasting menu'
        )
        withTitle.unmount()

        renderAsset({ gatsbyImageData })
        expect(screen.getByTestId('gatsby-image')).toHaveAttribute('alt', '')
    })
})
