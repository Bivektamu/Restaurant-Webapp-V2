import React from 'react'
import { render, screen } from '@testing-library/react'
import { useStaticQuery } from 'gatsby'
import { renderRichText } from 'gatsby-source-contentful/rich-text'

import Footer from '../Footer'
import Offer from '../layout/Offer'
import Reservation from '../layout/Reservation'
import Chefs from '../template-parts/Chefs'
import Menus from '../template-parts/Menus'
import Popular from '../template-parts/Popular'
import RecentBlog from '../template-parts/RecentBlog'
import Testimonials from '../template-parts/Testimonials'

jest.mock('gatsby-background-image', () => ({
    __esModule: true,
    default: ({ children }) => children,
}))

jest.mock('react-slick', () => ({
    __esModule: true,
    default: ({ children }) =>
        require('react').createElement('div', null, children),
}))

jest.mock('gatsby-source-contentful/rich-text', () => ({
    renderRichText: jest.fn(() => 'Rendered rich text'),
}))

const featuredImage = {
    gatsbyImageData: {
        layout: 'fixed',
        width: 100,
        height: 100,
        images: {},
    },
}

const emptySection = {
    allContentfulSection: { edges: [] },
}

const components = [
    ['Footer', Footer, { allContentfulFooter: { edges: [] } }],
    ['Chefs', Chefs, { ...emptySection, allContentfulChef: { edges: [] } }],
    [
        'Menus',
        Menus,
        { ...emptySection, allContentfulMenuItems: { edges: [] } },
    ],
    [
        'Popular',
        Popular,
        { ...emptySection, allContentfulMenuItems: { edges: [] } },
    ],
    [
        'RecentBlog',
        RecentBlog,
        { ...emptySection, allContentfulPost: { edges: [] } },
    ],
    ['Offer', Offer, emptySection],
    ['Reservation', Reservation, emptySection],
    [
        'Testimonials',
        Testimonials,
        { ...emptySection, allContentfulTestimonial: { edges: [] } },
    ],
]

describe('missing Contentful section fails soft', () => {
    beforeEach(() => {
        useStaticQuery.mockReset()
        renderRichText.mockClear()
    })

    it.each(components)(
        '%s renders nothing when edges is empty',
        (_, Component, data) => {
            useStaticQuery.mockReturnValue(data)

            const { container } = render(<Component />)

            expect(container).toBeEmptyDOMElement()
        }
    )

    it('Footer renders nothing when the collection is absent', () => {
        useStaticQuery.mockReturnValue({})

        const { container } = render(<Footer />)

        expect(container).toBeEmptyDOMElement()
    })

    it('Footer skips renderRichText when openTimes is missing', () => {
        useStaticQuery.mockReturnValue({
            allContentfulFooter: {
                edges: [
                    {
                        node: {
                            title: 'Visit us',
                            heading: 'Open late',
                        },
                    },
                ],
            },
        })

        render(<Footer />)

        expect(
            screen.getByRole('heading', { name: 'Visit us' })
        ).toBeInTheDocument()
        expect(screen.getByText('Open late')).toBeInTheDocument()
        expect(renderRichText).not.toHaveBeenCalled()
    })

    it('Chefs still renders its card grid with real data', () => {
        useStaticQuery.mockReturnValue({
            allContentfulSection: {
                edges: [
                    {
                        node: {
                            slug: 'chefs',
                            title: 'Our Chefs',
                            heading: 'Meet the team',
                        },
                    },
                ],
            },
            allContentfulChef: {
                edges: [
                    {
                        node: {
                            id: 'chef-1',
                            featuredImage,
                            name: 'Asha',
                            jobTitle: 'Head Chef',
                            facebookPage: null,
                            twitterPage: null,
                            instagramPage: null,
                            skypeId: null,
                        },
                    },
                ],
            },
        })

        render(<Chefs />)

        expect(
            screen.getByRole('heading', { name: 'Meet the team' })
        ).toBeInTheDocument()
        expect(
            screen.getByRole('heading', { name: 'Asha' })
        ).toBeInTheDocument()
    })

    it('Menus still renders items and tolerates a missing description', () => {
        useStaticQuery.mockReturnValue({
            allContentfulSection: {
                edges: [
                    {
                        node: {
                            title: 'Our Menu',
                            heading: 'Taste the best',
                        },
                    },
                ],
            },
            allContentfulMenuItems: {
                edges: [
                    {
                        node: {
                            id: 'menu-1',
                            featuredImage,
                            menuName: 'Paneer Tikka',
                            description: null,
                            price: '12',
                        },
                    },
                ],
            },
        })

        render(<Menus />)

        expect(
            screen.getByRole('heading', { name: 'Paneer Tikka' })
        ).toBeInTheDocument()
        expect(screen.getByText('$12')).toBeInTheDocument()
    })

    it('Popular still renders its card grid with real data', () => {
        useStaticQuery.mockReturnValue({
            allContentfulSection: {
                edges: [
                    {
                        node: {
                            slug: 'popular',
                            title: 'Popular',
                            heading: 'Most loved',
                        },
                    },
                ],
            },
            allContentfulMenuItems: {
                edges: [
                    {
                        node: {
                            id: 'menu-1',
                            featuredImage,
                            menuName: 'Paneer Tikka',
                            description: {
                                description: 'Charred cottage cheese.',
                            },
                        },
                    },
                ],
            },
        })

        render(<Popular />)

        expect(
            screen.getByRole('heading', { name: 'Paneer Tikka' })
        ).toBeInTheDocument()
    })

    it('RecentBlog still renders its card grid with real data', () => {
        useStaticQuery.mockReturnValue({
            allContentfulSection: {
                edges: [
                    {
                        node: {
                            slug: 'recent-news',
                            title: 'Recent News',
                            heading: 'From the kitchen',
                        },
                    },
                ],
            },
            allContentfulPost: {
                edges: [
                    {
                        node: {
                            id: 'blog-1',
                            slug: 'kitchen-stories',
                            title: 'Kitchen Stories',
                            featuredImage,
                        },
                    },
                ],
            },
        })

        render(<RecentBlog />)

        expect(
            screen.getByRole('heading', { name: 'From the kitchen' })
        ).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Read More' })).toHaveAttribute(
            'href',
            '/blogs/kitchen-stories'
        )
    })

    it('Offer still renders its content and link with real data', () => {
        useStaticQuery.mockReturnValue({
            allContentfulSection: {
                edges: [
                    {
                        node: {
                            title: 'Special Offer',
                            heading: 'Weekend deal',
                            featuredImage,
                        },
                    },
                ],
            },
        })

        render(<Offer />)

        expect(
            screen.getByRole('heading', { name: 'Weekend deal' })
        ).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Read More' })).toHaveAttribute(
            'href',
            '/blogs'
        )
    })

    it('Reservation still renders its content with real data', () => {
        useStaticQuery.mockReturnValue({
            allContentfulSection: {
                edges: [
                    {
                        node: {
                            title: 'Reserve',
                            heading: 'Book a table',
                            featuredImage: { fluid: {} },
                        },
                    },
                ],
            },
        })

        render(<Reservation />)

        expect(
            screen.getByRole('heading', { name: 'Book a table' })
        ).toBeInTheDocument()
        expect(
            screen.getByRole('link', { name: 'Book Table' })
        ).toHaveAttribute('href', '/book')
    })

    it('Testimonials still renders slides and tolerates a missing quote', () => {
        useStaticQuery.mockReturnValue({
            allContentfulSection: {
                edges: [
                    {
                        node: {
                            title: 'Testimonials',
                            heading: 'What guests say',
                        },
                    },
                ],
            },
            allContentfulTestimonial: {
                edges: [
                    {
                        node: {
                            id: 'testimonial-1',
                            avatar: featuredImage,
                            name: 'Ravi',
                            testimonial: null,
                            jobTitle: 'Regular',
                        },
                    },
                ],
            },
        })

        render(<Testimonials />)

        expect(
            screen.getByRole('heading', { name: 'What guests say' })
        ).toBeInTheDocument()
        expect(
            screen.getByRole('heading', { name: /Ravi/ })
        ).toBeInTheDocument()
    })
})
