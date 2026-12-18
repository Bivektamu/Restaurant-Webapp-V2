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
    { to, children, activeClassName, ...rest },
    ref
) {
    // activeClassName is a Gatsby-only prop; keep it out of the DOM.
    return React.createElement('a', { ...rest, href: to, ref }, children)
})

module.exports = {
    graphql,
    Link,
    navigate: jest.fn(),
    useStaticQuery: jest.fn(() => ({})),
}
