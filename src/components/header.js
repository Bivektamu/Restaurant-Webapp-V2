import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'

const Header = () => {
    const [isNavOpen, setIsNavOpen] = useState(false)

    const toggleNav = () => setIsNavOpen(open => !open)
    const closeNav = () => setIsNavOpen(false)

    return (
        <header
            className={`fixed-menu${isNavOpen ? ' active_nav' : ''}`}
            id='header'
        >
            <div className='menu-header'>
                <Link id='logo' to='/' onClick={closeNav}>
                    <StaticImage
                        src='../images/nav/logo.png'
                        alt='Restaurant Web App'
                        width={100}
                        formats={['auto', 'webp', 'avif']}
                    />
                </Link>
            </div>

            <button
                id='nav-toggle'
                type='button'
                aria-label='Toggle navigation'
                aria-expanded={isNavOpen}
                aria-controls='primary-navigation'
                onClick={toggleNav}
            >
                <span aria-hidden='true'></span>
            </button>

            <div className='nav-wrapper' id='primary-navigation'>
                <div className='navbar'>
                    <ul className='navbar-nav'>
                        <li className='nav-item'>
                            <Link
                                className='nav-link'
                                activeClassName='active'
                                to='/'
                                onClick={closeNav}
                            >
                                <StaticImage
                                    src='../images/nav/nav-home.png'
                                    alt=''
                                    className='img'
                                    width={20}
                                />
                                home
                            </Link>
                        </li>

                        <li className='nav-item'>
                            <Link
                                className='nav-link'
                                activeClassName='active'
                                to='/menu'
                                onClick={closeNav}
                            >
                                <StaticImage
                                    src='../images/nav/nav-menu.png'
                                    alt=''
                                    className='img'
                                    width={20}
                                />
                                Menu
                            </Link>
                        </li>

                        <li className='nav-item'>
                            <Link
                                className='nav-link'
                                activeClassName='active'
                                to='/book'
                                onClick={closeNav}
                            >
                                <StaticImage
                                    src='../images/nav/nav-book.png'
                                    alt=''
                                    className='img'
                                    width={20}
                                />
                                Book A Table
                            </Link>
                        </li>

                        <li className='nav-item'>
                            <Link
                                id='blog-link'
                                className='nav-link'
                                activeClassName='active'
                                to='/blogs'
                                onClick={closeNav}
                            >
                                <StaticImage
                                    src='../images/nav/nav-blog.png'
                                    alt=''
                                    className='img'
                                    width={20}
                                />
                                Blogs
                            </Link>
                        </li>

                        <li className='nav-item'>
                            <Link
                                className='nav-link'
                                activeClassName='active'
                                to='/about'
                                onClick={closeNav}
                            >
                                <StaticImage
                                    src='../images/nav/nav-about.png'
                                    alt=''
                                    className='img'
                                    width={20}
                                />
                                About
                            </Link>
                        </li>

                        <li className='nav-item'>
                            <Link
                                className='nav-link'
                                activeClassName='active'
                                to='/contact'
                                onClick={closeNav}
                            >
                                <StaticImage
                                    src='../images/nav/nav-contact.png'
                                    alt=''
                                    className='img'
                                    width={20}
                                />
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    )
}

Header.propTypes = {
    siteTitle: PropTypes.string,
}

Header.defaultProps = {
    siteTitle: ``,
}

export default Header
