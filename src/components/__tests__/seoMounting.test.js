import React from 'react'
import { render, screen } from '@testing-library/react'

import Home from '../../pages/index'
import About from '../../pages/about'
import Blogs from '../../pages/blogs'
import Book from '../../pages/book'
import Contact from '../../pages/contact'
import Menu from '../../pages/menu'
import Blog from '../template-parts/Blog'

// Keep page renders light: the sections below have their own tests and
// useStaticQuery shapes that are irrelevant to metadata mounting.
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

jest.mock('../seo', () => ({
    __esModule: true,
    default: ({ title, description }) =>
        require('react').createElement('div', {
            'data-testid': 'seo',
            'data-title': title,
            'data-description': description,
        }),
}))

jest.mock('../layout/Card', () => () => null)
jest.mock('../layout/Offer', () => () => null)
jest.mock('../layout/Reservation', () => () => null)
jest.mock('../template-parts/Hero', () => () => null)
jest.mock('../template-parts/Popular', () => () => null)
jest.mock('../template-parts/RecentBlog', () => () => null)
jest.mock('../template-parts/Menus', () => () => null)
jest.mock('../template-parts/Chefs', () => () => null)
jest.mock('../template-parts/Testimonials', () => () => null)
jest.mock('../template-parts/BookingForm', () => () => null)
jest.mock('../template-parts/ContactForm', () => () => null)

const pages = [
    {
        route: '/',
        Component: Home,
        props: {},
        title: 'Home',
        description:
            'Welcome to our restaurant — explore our menu, book a table, and read the latest news from our kitchen.',
    },
    {
        route: '/about',
        Component: About,
        props: {},
        title: 'About Us',
        description:
            'Meet our chefs and discover the story and people behind our restaurant.',
    },
    {
        route: '/blogs',
        Component: Blogs,
        props: { data: { blogs: { edges: [] } } },
        title: 'Blogs',
        description:
            'Read the latest news, stories, and updates from our restaurant kitchen.',
    },
    {
        route: '/book',
        Component: Book,
        props: {},
        title: 'Book a Table',
        description:
            'Reserve your table online for an unforgettable dining experience.',
    },
    {
        route: '/contact',
        Component: Contact,
        props: {},
        title: 'Contact Us',
        description:
            'Get in touch with us for questions, feedback, or reservation enquiries.',
    },
    {
        route: '/menu',
        Component: Menu,
        props: {},
        title: 'Menu',
        description:
            'Explore our menu of fresh, seasonal dishes prepared by our chefs.',
    },
]

describe('SEO metadata mounting', () => {
    it.each(pages)(
        '$route mounts SEO with its own title and description',
        ({ Component, props, title, description }) => {
            render(<Component {...props} />)

            const seo = screen.getByTestId('seo')
            expect(seo).toHaveAttribute('data-title', title)
            expect(seo).toHaveAttribute('data-description', description)
            expect(seo.getAttribute('data-description')).not.toMatch(
                /Gatsby|Kick off your next/
            )
        }
    )

    it('uses unique titles and descriptions across the static pages', () => {
        const titles = []
        const descriptions = []

        pages.forEach(({ Component, props }) => {
            const { unmount } = render(<Component {...props} />)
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

        const seo = screen.getByTestId('seo')
        expect(seo).toHaveAttribute('data-title', 'Kitchen Stories')
        expect(seo).toHaveAttribute(
            'data-description',
            'Kitchen Stories — stories and updates from our restaurant blog.'
        )
    })
})
