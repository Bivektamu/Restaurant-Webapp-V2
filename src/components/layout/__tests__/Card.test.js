import React from 'react'
import { render, screen } from '@testing-library/react'
import Card from '../Card'

// Card only consumes the shape passed in props, so it can be tested without
// GraphQL or Contentful.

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

    it('renders each recent-news card with its own link', () => {
        render(
            <Card
                slug='recent-news'
                items={[
                    blogItem,
                    {
                        node: {
                            id: 'blog-2',
                            title: 'Second Story',
                            slug: 'second-story',
                            featuredImage,
                        },
                    },
                ]}
            />
        )

        const links = screen.getAllByRole('link', { name: 'Read More' })
        expect(links).toHaveLength(2)
        expect(links[0]).toHaveAttribute('href', '/blogs/kitchen-stories')
        expect(links[1]).toHaveAttribute('href', '/blogs/second-story')
        expect(
            screen.getByRole('heading', { name: 'Second Story' })
        ).toBeInTheDocument()
    })

    it('renders valid social URLs and turns skypeId into a skype link', () => {
        render(
            <Card
                slug='chefs'
                items={[
                    {
                        node: {
                            id: 'chef-1',
                            featuredImage,
                            name: 'Asha',
                            jobTitle: 'Head Chef',
                            facebookPage: 'https://facebook.com/asha',
                            twitterPage: 'https://twitter.com/asha',
                            instagramPage: 'https://instagram.com/asha',
                            skypeId: 'asha.skype',
                        },
                    },
                ]}
            />
        )

        expect(screen.getByRole('link', { name: 'Facebook' })).toHaveAttribute(
            'href',
            'https://facebook.com/asha'
        )
        expect(screen.getByRole('link', { name: 'Twitter' })).toHaveAttribute(
            'href',
            'https://twitter.com/asha'
        )
        expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute(
            'href',
            'https://instagram.com/asha'
        )
        expect(screen.getByRole('link', { name: 'Skype' })).toHaveAttribute(
            'href',
            'skype:asha.skype?chat'
        )
    })

    it('omits null, empty or invalid social links', () => {
        const { container } = render(
            <Card
                slug='chefs'
                items={[
                    {
                        node: {
                            id: 'chef-1',
                            featuredImage,
                            name: 'Asha',
                            jobTitle: 'Head Chef',
                            facebookPage: null,
                            twitterPage: '',
                            instagramPage: 'not-a-url',
                            skypeId: null,
                        },
                    },
                ]}
            />
        )

        expect(
            screen.getByRole('heading', { name: 'Asha' })
        ).toBeInTheDocument()
        expect(screen.queryByRole('link')).not.toBeInTheDocument()
        expect(container.querySelector('.social-links')).toBeNull()
    })

    it('renders only the valid social links when some are missing', () => {
        render(
            <Card
                slug='chefs'
                items={[
                    {
                        node: {
                            id: 'chef-1',
                            featuredImage,
                            name: 'Asha',
                            jobTitle: 'Head Chef',
                            facebookPage: 'https://facebook.com/asha',
                            twitterPage: null,
                            instagramPage: 'javascript:alert(1)',
                            skypeId: '  ',
                        },
                    },
                ]}
            />
        )

        const links = screen.getAllByRole('link')
        expect(links).toHaveLength(1)
        expect(links[0]).toHaveAttribute('href', 'https://facebook.com/asha')
        expect(links[0]).toHaveAttribute('aria-label', 'Facebook')
    })

    it('renders each chef card with its own title and social links', () => {
        const chef = (id, name, jobTitle, handle) => ({
            node: {
                id,
                featuredImage,
                name,
                jobTitle,
                facebookPage: `https://facebook.com/${handle}`,
                twitterPage: `https://twitter.com/${handle}`,
                instagramPage: `https://instagram.com/${handle}`,
                skypeId: `${handle}.skype`,
            },
        })

        render(
            <Card
                slug='chefs'
                items={[
                    chef('chef-1', 'Asha', 'Head Chef', 'asha'),
                    chef('chef-2', 'Ravi', 'Sous Chef', 'ravi'),
                ]}
            />
        )

        expect(
            screen.getByRole('heading', { name: 'Asha' })
        ).toBeInTheDocument()
        expect(
            screen.getByRole('heading', { name: 'Ravi' })
        ).toBeInTheDocument()
        expect(screen.getByText('Head Chef')).toBeInTheDocument()
        expect(screen.getByText('Sous Chef')).toBeInTheDocument()

        const links = screen.getAllByRole('link')
        expect(links).toHaveLength(8)
        expect(links[0]).toHaveAttribute('href', 'https://facebook.com/asha')
        expect(links[4]).toHaveAttribute('href', 'https://facebook.com/ravi')
        expect(screen.queryByText('Read More')).not.toBeInTheDocument()
    })
})
