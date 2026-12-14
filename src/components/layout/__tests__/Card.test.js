import React from 'react'
import { render, screen } from '@testing-library/react'
import Card from '../Card'

// Card only consumes the shape passed in props, so it can be tested without
// GraphQL or Contentful. One item per render: DATA-03 makes multi-item
// renders share state, and that stays a separate roadmap item.

const featuredImage = {
    gatsbyImageData: {
        layout: 'fixed',
        width: 100,
        height: 100,
        images: {},
    },
}

const menuItem = {
    node: {
        id: 'menu-1',
        menuName: 'Paneer Tikka',
        description: { description: 'Charred cottage cheese with spices.' },
        featuredImage,
    },
}

const blogItem = {
    node: {
        id: 'blog-1',
        title: 'Kitchen Stories',
        slug: 'kitchen-stories',
        featuredImage,
    },
}

describe('Card', () => {
    it('renders a menu name and description', () => {
        render(<Card slug='menus' items={[menuItem]} />)

        expect(
            screen.getByRole('heading', { name: 'Paneer Tikka' })
        ).toBeInTheDocument()
        expect(
            screen.getByText('Charred cottage cheese with spices.')
        ).toBeInTheDocument()
        expect(screen.queryByText('Read More')).not.toBeInTheDocument()
    })

    it('links recent news cards to their blog post', () => {
        render(<Card slug='recent-news' items={[blogItem]} />)

        expect(
            screen.getByRole('heading', { name: 'Kitchen Stories' })
        ).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Read More' })).toHaveAttribute(
            'href',
            '/blogs/kitchen-stories'
        )
    })
})
