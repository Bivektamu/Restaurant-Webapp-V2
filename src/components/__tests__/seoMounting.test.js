import React from 'react'
import { render, screen } from '@testing-library/react'

import Home, { Head as HomeHead } from '../../pages/index'
import About, { Head as AboutHead } from '../../pages/about'
import Blogs, { Head as BlogsHead } from '../../pages/blogs'
import Book, { Head as BookHead } from '../../pages/book'
import Contact, { Head as ContactHead } from '../../pages/contact'
import Menu, { Head as MenuHead } from '../../pages/menu'
import { Head as BlogHead } from '../template-parts/Blog'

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

jest.mock('../seo', () => ({
    __esModule: true,
    default: ({ title, description, pathname }) =>
        require('react').createElement('div', {
            'data-testid': 'seo',
            'data-title': title,
            'data-description': description,
            'data-pathname': pathname,
        }),
}))

const pages = [
    {
        route: '/',
        Component: Home,
        Head: HomeHead,
        props: {},
        pathname: '/',
        title: 'Home',
        description:
            'Welcome to our restaurant — explore our menu, book a table, and read the latest news from our kitchen.',
    },
    {
        route: '/about',
        Component: About,
        Head: AboutHead,
        props: {},
        pathname: '/about',
        title: 'About Us',
        description:
            'Meet our chefs and discover the story and people behind our restaurant.',
    },
    {
        route: '/blogs',
        Component: Blogs,
        Head: BlogsHead,
        props: { data: { blogs: { edges: [] } } },
        pathname: '/blogs',
        title: 'Blogs',
        description:
            'Read the latest news, stories, and updates from our restaurant kitchen.',
    },
    {
        route: '/book',
        Component: Book,
        Head: BookHead,
        props: {},
        pathname: '/book',
        title: 'Book a Table',
        description:
            'Reserve your table online for an unforgettable dining experience.',
    },
    {
        route: '/contact',
        Component: Contact,
        Head: ContactHead,
        props: {},
        pathname: '/contact',
        title: 'Contact Us',
        description:
            'Get in touch with us for questions, feedback, or reservation enquiries.',
    },
    {
        route: '/menu',
        Component: Menu,
        Head: MenuHead,
        props: {},
        pathname: '/menu',
        title: 'Menu',
        description:
            'Explore our menu of fresh, seasonal dishes prepared by our chefs.',
    },
]

describe('SEO metadata mounting', () => {
    it.each(pages)(
        '$route exports Head with its own title and description',
        ({ Head, props, title, description, pathname }) => {
            render(<Head {...props} />)

            const seo = screen.getByTestId('seo')
            expect(seo).toHaveAttribute('data-title', title)
            expect(seo).toHaveAttribute('data-description', description)
            expect(seo).toHaveAttribute('data-pathname', pathname)
            expect(seo.getAttribute('data-description')).not.toMatch(
                /Gatsby|Kick off your next/
            )
        }
    )

    it('uses unique titles and descriptions across the static pages', () => {
        const titles = []
        const descriptions = []

        pages.forEach(({ Head, props }) => {
            const { unmount } = render(<Head {...props} />)
            const seo = screen.getByTestId('seo')
            titles.push(seo.getAttribute('data-title'))
            descriptions.push(seo.getAttribute('data-description'))
            unmount()
        })

        expect(new Set(titles).size).toBe(pages.length)
        expect(new Set(descriptions).size).toBe(pages.length)
    })

    it('uses the Contentful post title on the blog post template', () => {
        render(
            <BlogHead
                data={{
                    blog: {
                        title: 'Kitchen Stories',
                        slug: 'kitchen-stories',
                        featuredImage: null,
                        content: null,
                    },
                }}
            />
        )

        const seo = screen.getByTestId('seo')
        expect(seo).toHaveAttribute('data-title', 'Kitchen Stories')
        expect(seo).toHaveAttribute(
            'data-description',
            'Kitchen Stories — stories and updates from our restaurant blog.'
        )
        expect(seo).toHaveAttribute('data-pathname', '/blogs/kitchen-stories')
    })
})
