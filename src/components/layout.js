/**
 * Layout component that queries for data
 * with Gatsby's useStaticQuery component
 *
 * See: https://www.gatsbyjs.com/docs/use-static-query/
 */

import * as React from 'react'
import PropTypes from 'prop-types'

import Header from './header'
import Footer from './Footer'

import './../main.scss'

const Layout = ({ children }) => {
    return (
        <>
            <Header siteTitle={`Title`} />

            <main id='main'>{children}</main>
            <Footer />
        </>
    )
}

Layout.propTypes = {
    children: PropTypes.node.isRequired,
}

export default Layout
