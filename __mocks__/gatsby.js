const React = require('react')

// Minimal stand-ins for the Gatsby runtime so component tests can run
// without a Gatsby build or a Contentful connection.

function graphql(strings, ...values) {
    return strings.reduce(
        (result, string, index) => result + string + (values[index] || ''),
        ''
    )
}

const Link = React.forwardRef(function LinkMock(
    { to, children, activeClassName, activeStyle, partiallyActive, ...rest },
    ref
) {
    // Gatsby-only props stay out of the DOM; expose partial matching for tests.
    const partial = partiallyActive ? { 'data-partially-active': 'true' } : {}
    return React.createElement(
        'a',
        { ...rest, ...partial, href: to, ref },
        children
    )
})

module.exports = {
    graphql,
    Link,
    navigate: jest.fn(),
    useStaticQuery: jest.fn(() => ({})),
}
