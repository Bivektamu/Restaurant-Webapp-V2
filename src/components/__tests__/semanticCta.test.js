import React from 'react'
import { render, screen } from '@testing-library/react'
import { useStaticQuery } from 'gatsby'

import Offer from '../layout/Offer'
import Reservation from '../layout/Reservation'

jest.mock('gbimage-bridge', () => ({
    __esModule: true,
    BgImage: ({ children }) => children,
}))

const section = {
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
}

describe('call-to-action links', () => {
    beforeEach(() => {
        useStaticQuery.mockReset()
        useStaticQuery.mockReturnValue(section)
    })

    it('Offer renders a link, not a button nested inside a link', () => {
        const { container } = render(<Offer />)

        const link = screen.getByRole('link', { name: 'Read More' })
        expect(link).toHaveAttribute('href', '/blogs')
        expect(link).toHaveClass('button')
        expect(container.querySelector('a button')).toBeNull()
        expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })

    it('Reservation renders a link, not a button nested inside a link', () => {
        const { container } = render(<Reservation />)

        const link = screen.getByRole('link', { name: 'Book Table' })
        expect(link).toHaveAttribute('href', '/book')
        expect(link).toHaveClass('button')
        expect(container.querySelector('a button')).toBeNull()
        expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })
})
