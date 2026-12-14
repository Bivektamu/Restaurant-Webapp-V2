const React = require('react')

// Renders the image data as a plain <img> so tests can assert on alt text
// and class names without the real gatsby-plugin-image transformer.

function GatsbyImage({ image, alt = '', ...rest }) {
    return React.createElement('img', {
        ...rest,
        alt,
        'data-testid': 'gatsby-image',
    })
}

module.exports = {
    GatsbyImage,
    StaticImage: GatsbyImage,
    getImage: () => null,
}
