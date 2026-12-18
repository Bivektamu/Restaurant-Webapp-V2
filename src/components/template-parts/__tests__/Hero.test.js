import React from 'react'
import { render, screen } from '@testing-library/react'

import Hero from '../Hero'

jest.mock('react-slick', () => ({
    __esModule: true,
    default: ({ children }) =>
        require('react').createElement('div', null, children),
}))

const homeHero = {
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
}

describe('Hero', () => {
    it('renders nothing when no hero is passed', () => {
        const { container } = render(<Hero slug='page-missing' hero={null} />)

        expect(container).toBeEmptyDOMElement()
    })

    it('renders nothing when the hero data is undefined', () => {
        const { container } = render(<Hero slug='page-home' hero={undefined} />)

        expect(container).toBeEmptyDOMElement()
    })

    it('renders the page hero with the home CTA', () => {
        render(<Hero slug='page-home' hero={homeHero} />)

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

    it('renders a non-home hero without the CTA or slider when fields are missing', () => {
        render(
            <Hero
                slug='page-about'
                hero={{ slug: 'page-about', title: 'About Hero' }}
            />
        )

        expect(
            screen.getByRole('heading', { name: 'About Hero' })
        ).toBeInTheDocument()
        expect(
            screen.queryByRole('link', { name: 'Book Now' })
        ).not.toBeInTheDocument()
    })
})
