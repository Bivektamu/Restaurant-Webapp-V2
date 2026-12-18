import React from 'react'
import { render, screen } from '@testing-library/react'
import { useStaticQuery } from 'gatsby'

import Card from '../layout/Card'
import Offer from '../layout/Offer'
import Reservation from '../layout/Reservation'
import Blog from '../template-parts/Blog'
import Carousel from '../template-parts/Carousel'
import Menus from '../template-parts/Menus'
import Testimonials from '../template-parts/Testimonials'

jest.mock('gbimage-bridge', () => ({
    __esModule: true,
    BgImage: ({ children, image, Tag, ...rest }) =>
        require('react').createElement(
            'section',
            {
                ...rest,
                'data-testid': 'background-image',
                'data-image': String(Boolean(image)),
            },
            children
        ),
}))

jest.mock('react-slick', () => ({
    __esModule: true,
    default: ({ children }) =>
        require('react').createElement('div', null, children),
}))

jest.mock('../seo', () => () => null)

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

describe('missing featured images degrade gracefully', () => {
    beforeEach(() => {
        useStaticQuery.mockReset()
    })

    it('Card renders a menu item without an image', () => {
        render(
            <Card
                slug='menus'
                items={[
                    {
                        node: {
                            id: 'menu-1',
                            menuName: 'Paneer Tikka',
                            description: { description: 'Charred.' },
                            featuredImage: null,
                        },
                    },
                ]}
            />
        )

        expect(
            screen.getByRole('heading', { name: 'Paneer Tikka' })
        ).toBeInTheDocument()
        expect(screen.queryByTestId('gatsby-image')).not.toBeInTheDocument()
    })

    it('Menus renders items without images', () => {
        useStaticQuery.mockReturnValue({
            allContentfulSection: {
                edges: [
                    { node: { title: 'Our Menu', heading: 'Taste the best' } },
                ],
            },
            allContentfulMenuItems: {
                edges: [
                    {
                        node: {
                            id: 'menu-1',
                            featuredImage: null,
                            menuName: 'Paneer Tikka',
                            description: { description: 'Charred.' },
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
        expect(screen.queryByTestId('gatsby-image')).not.toBeInTheDocument()
    })

    it('Offer renders its copy without an image', () => {
        useStaticQuery.mockReturnValue({
            allContentfulSection: {
                edges: [
                    {
                        node: {
                            title: 'Special Offer',
                            heading: 'Weekend deal',
                            featuredImage: null,
                        },
                    },
                ],
            },
        })

        render(<Offer />)

        expect(
            screen.getByRole('heading', { name: 'Weekend deal' })
        ).toBeInTheDocument()
        expect(screen.queryByTestId('gatsby-image')).not.toBeInTheDocument()
    })

    it('Reservation falls back to a plain section without image data', () => {
        useStaticQuery.mockReturnValue({
            allContentfulSection: {
                edges: [
                    {
                        node: {
                            title: 'Reserve',
                            heading: 'Book a table',
                            featuredImage: null,
                        },
                    },
                ],
            },
        })

        render(<Reservation />)

        expect(
            screen.getByRole('heading', { name: 'Book a table' })
        ).toBeInTheDocument()
        expect(screen.queryByTestId('background-image')).not.toBeInTheDocument()
    })

    it('Reservation still uses BgImage when gatsbyImageData exists', () => {
        useStaticQuery.mockReturnValue({
            allContentfulSection: {
                edges: [
                    {
                        node: {
                            title: 'Reserve',
                            heading: 'Book a table',
                            featuredImage: {
                                gatsbyImageData: {
                                    layout: 'fullWidth',
                                    width: 100,
                                    height: 100,
                                    images: {},
                                },
                            },
                        },
                    },
                ],
            },
        })

        render(<Reservation />)

        expect(screen.getByTestId('background-image')).toHaveAttribute(
            'data-image',
            'true'
        )
    })

    it('Testimonials renders a slide without an avatar', () => {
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
                            avatar: null,
                            name: 'Ravi',
                            testimonial: { testimonial: 'Great food' },
                            jobTitle: 'Regular',
                        },
                    },
                ],
            },
        })

        render(<Testimonials />)

        expect(screen.getByText('Great food')).toBeInTheDocument()
        expect(screen.queryByTestId('gatsby-image')).not.toBeInTheDocument()
    })

    it('Carousel renders a slide whose image data is missing', () => {
        render(<Carousel slides={[{ id: 'slide-1', gatsbyImageData: null }]} />)

        expect(screen.queryByTestId('gatsby-image')).not.toBeInTheDocument()
    })

    it('Blog renders a post without a featured image', () => {
        const { container } = render(
            <Blog
                data={{
                    blog: {
                        title: 'Kitchen Stories',
                        featuredImage: null,
                        content: null,
                    },
                }}
            />
        )

        expect(
            screen.getByRole('heading', { name: 'Kitchen Stories' })
        ).toBeInTheDocument()
        expect(
            container.querySelector('[data-testid="gatsby-image"]')
        ).toBeNull()
    })
})
