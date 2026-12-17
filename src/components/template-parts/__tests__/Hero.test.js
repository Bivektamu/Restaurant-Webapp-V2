import React from 'react'
import { render, screen } from '@testing-library/react'
import { useStaticQuery } from 'gatsby'

import Hero from '../Hero'

jest.mock('react-slick', () => ({
    __esModule: true,
    default: ({ children }) =>
        require('react').createElement('div', null, children),
}))

const heroEdges = [
    {
        node: {
            slug: 'page-home',
            title: 'Home Hero',
            content: { content: 'Welcome to the restaurant' },
            heroSlider: [
                {
                    id: 'slide-1',
                    gatsbyImageData: {
                        layout: 'fixed',
                        width: 100,
                        height: 100,
                        images: {},
                    },
                },
            ],
        },
    },
]

describe('Hero', () => {
    beforeEach(() => {
        useStaticQuery.mockReset()
    })

    it('renders nothing when no hero matches the slug', () => {
        useStaticQuery.mockReturnValue({
            allContentfulHero: { edges: heroEdges },
        })

        const { container } = render(<Hero slug='page-missing' />)

        expect(container).toBeEmptyDOMElement()
    })

    it('renders nothing when the hero collection is empty', () => {
        useStaticQuery.mockReturnValue({
            allContentfulHero: { edges: [] },
        })

        const { container } = render(<Hero slug='page-home' />)

        expect(container).toBeEmptyDOMElement()
    })

    it('renders the matching hero with the home CTA', () => {
        useStaticQuery.mockReturnValue({
            allContentfulHero: { edges: heroEdges },
        })

        render(<Hero slug='page-home' />)

        expect(
            screen.getByRole('heading', { name: 'Home Hero' })
        ).toBeInTheDocument()
        expect(
            screen.getByText('Welcome to the restaurant')
        ).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Book Now' })).toHaveAttribute(
            'href',
            '/book'
        )
    })

    it('renders the matching hero without the CTA or slider when fields are missing', () => {
        useStaticQuery.mockReturnValue({
            allContentfulHero: {
                edges: [
                    {
                        node: {
                            slug: 'page-about',
                            title: 'About Hero',
                        },
                    },
                ],
            },
        })

        render(<Hero slug='page-about' />)

        expect(
            screen.getByRole('heading', { name: 'About Hero' })
        ).toBeInTheDocument()
        expect(
            screen.queryByRole('link', { name: 'Book Now' })
        ).not.toBeInTheDocument()
    })
})
