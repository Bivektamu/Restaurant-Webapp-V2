/**
 * @jest-environment node
 */
const path = require('path')

const { createPages } = require('../gatsby-node')

const component = path.resolve('./src/components/template-parts/Blog.js')

const setup = result => {
    const graphql = jest.fn().mockResolvedValue(result)
    const createPage = jest.fn()
    const reporter = { panicOnBuild: jest.fn(), warn: jest.fn() }

    return {
        graphql,
        createPage,
        reporter,
        run: () => createPages({ graphql, actions: { createPage }, reporter }),
    }
}

describe('createPages', () => {
    it('creates one page per blog post', async () => {
        const { createPage, reporter, run } = setup({
            data: {
                blogs: {
                    edges: [
                        { node: { slug: 'kitchen-stories' } },
                        { node: { slug: 'second-story' } },
                    ],
                },
            },
        })

        await run()

        expect(createPage).toHaveBeenCalledTimes(2)
        expect(createPage).toHaveBeenNthCalledWith(1, {
            path: '/blogs/kitchen-stories',
            component,
            context: { slug: 'kitchen-stories' },
        })
        expect(createPage).toHaveBeenNthCalledWith(2, {
            path: '/blogs/second-story',
            component,
            context: { slug: 'second-story' },
        })
        expect(reporter.warn).not.toHaveBeenCalled()
        expect(reporter.panicOnBuild).not.toHaveBeenCalled()
    })

    it('panics with the GraphQL message and creates nothing on errors', async () => {
        const { createPage, reporter, run } = setup({
            errors: [{ message: 'Cannot query field "blogs"' }],
        })

        await run()

        expect(createPage).not.toHaveBeenCalled()
        expect(reporter.panicOnBuild).toHaveBeenCalledWith(
            expect.stringContaining('Cannot query field "blogs"')
        )
        expect(reporter.warn).not.toHaveBeenCalled()
    })

    it('warns and creates nothing when there are no posts', async () => {
        const { createPage, reporter, run } = setup({
            data: { blogs: { edges: [] } },
        })

        await run()

        expect(createPage).not.toHaveBeenCalled()
        expect(reporter.warn).toHaveBeenCalledWith(
            expect.stringContaining('No Contentful blog posts found')
        )
        expect(reporter.panicOnBuild).not.toHaveBeenCalled()
    })

    it('warns and creates nothing when the blogs field is absent', async () => {
        const { createPage, reporter, run } = setup({ data: {} })

        await run()

        expect(createPage).not.toHaveBeenCalled()
        expect(reporter.warn).toHaveBeenCalled()
    })

    it('skips posts without a slug and warns', async () => {
        const { createPage, reporter, run } = setup({
            data: {
                blogs: {
                    edges: [
                        { node: { slug: 'kitchen-stories' } },
                        { node: { slug: null } },
                    ],
                },
            },
        })

        await run()

        expect(createPage).toHaveBeenCalledTimes(1)
        expect(createPage).toHaveBeenCalledWith(
            expect.objectContaining({ path: '/blogs/kitchen-stories' })
        )
        expect(reporter.warn).toHaveBeenCalledWith(
            expect.stringContaining('1 blog post(s) were skipped')
        )
    })
})
