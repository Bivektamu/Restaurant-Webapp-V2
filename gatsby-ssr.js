/**
 * Implement Gatsby's SSR (Server Side Rendering) APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/ssr-apis/
 */

import React from 'react'

const FONT_STYLESHEETS = [
    'https://use.fontawesome.com/releases/v5.8.1/css/all.css',
    'https://fonts.googleapis.com/css?family=Poppins:200,200i,300,300i,400,400i,500,500i,600,600i,700&display=swap',
    'https://fonts.googleapis.com/css?family=Josefin+Sans:200,200i,300,300i,400,400i,500,500i,600,600i,700&display=swap',
]

export const onRenderBody = ({ setHeadComponents, setHtmlAttributes }) => {
    if (setHtmlAttributes) {
        setHtmlAttributes({ lang: 'en' })
    }

    setHeadComponents([
        <link
            key='preconnect-google-fonts'
            rel='preconnect'
            href='https://fonts.googleapis.com'
        />,
        <link
            key='preconnect-google-font-static'
            rel='preconnect'
            href='https://fonts.gstatic.com'
            crossOrigin='anonymous'
        />,
        <link
            key='preconnect-fontawesome'
            rel='preconnect'
            href='https://use.fontawesome.com'
            crossOrigin='anonymous'
        />,
        ...FONT_STYLESHEETS.map(href => (
            <link key={href} rel='stylesheet' href={href} />
        )),
    ])
}
