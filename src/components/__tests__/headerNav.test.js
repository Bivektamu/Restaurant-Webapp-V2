import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'

import Header from '../header'

describe('Header navigation toggle', () => {
    it('exposes its state with aria-expanded and toggles the header class', () => {
        const { container } = render(<Header />)
        const header = container.querySelector('header')
        const toggle = screen.getByRole('button', { name: 'Toggle navigation' })

        expect(toggle).toHaveAttribute('aria-expanded', 'false')
        expect(toggle).toHaveAttribute('aria-controls', 'primary-navigation')
        expect(container.querySelector('#primary-navigation')).not.toBeNull()
        expect(header).not.toHaveClass('active_nav')

        fireEvent.click(toggle)

        expect(toggle).toHaveAttribute('aria-expanded', 'true')
        expect(header).toHaveClass('active_nav')

        fireEvent.click(toggle)

        expect(toggle).toHaveAttribute('aria-expanded', 'false')
        expect(header).not.toHaveClass('active_nav')
    })

    it('closes the navigation when a nav link is clicked', () => {
        const { container } = render(<Header />)
        const header = container.querySelector('header')
        const toggle = screen.getByRole('button', { name: 'Toggle navigation' })

        fireEvent.click(toggle)
        expect(toggle).toHaveAttribute('aria-expanded', 'true')

        fireEvent.click(screen.getByRole('link', { name: /^Menu$/i }))

        expect(toggle).toHaveAttribute('aria-expanded', 'false')
        expect(header).not.toHaveClass('active_nav')
    })

    it('marks the Blogs link as partially active for post routes', () => {
        render(<Header />)

        const blogsLink = screen.getByRole('link', { name: /^Blogs$/i })
        expect(blogsLink).toHaveAttribute('data-partially-active', 'true')
    })
})
