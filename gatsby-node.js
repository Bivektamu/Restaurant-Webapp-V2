const path = require('path')

const BLOG_PAGES_QUERY = `
    {
        blogs: allContentfulPost {
            edges {
                node {
                    slug
                    title
                    content {
                        raw
                        references {
                            ... on ContentfulAsset {
                                __typename
                                contentful_id
                                gatsbyImageData
                            }
                        }
                    }
                    featuredImage {
                        gatsbyImageData
                    }
                }
            }
        }
    }
`

exports.createPages = async ({
    graphql,
    actions: { createPage },
    reporter,
}) => {
    const result = await graphql(BLOG_PAGES_QUERY)

    if (result.errors) {
        reporter.panicOnBuild(
            `Failed to query blog posts for page creation:\n${result.errors
                .map(error => error.message)
                .join('\n')}`
        )
        return
    }

    const edges = result.data?.blogs?.edges

    if (!edges || edges.length === 0) {
        reporter.warn(
            'No Contentful blog posts found; no /blogs/:slug pages were created.'
        )
        return
    }

    const posts = edges.filter(({ node }) => node && node.slug)

    if (posts.length < edges.length) {
        reporter.warn(
            `${
                edges.length - posts.length
            } blog post(s) were skipped because they have no slug.`
        )
    }

    posts.forEach(({ node }) => {
        createPage({
            path: `/blogs/${node.slug}`,
            component: path.resolve(`./src/components/template-parts/Blog.js`),
            context: {
                slug: node.slug,
            },
        })
    })
}
