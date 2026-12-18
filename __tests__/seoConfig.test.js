/**
 * @jest-environment node
 */
const fs = require('fs')
const path = require('path')

const config = require('../gatsby-config')
const pkg = require('../package.json')

const SITE_URL = 'https://restaurantapp.netlify.app'

describe('SEO configuration', () => {
    it('sets siteUrl without a trailing slash', () => {
        expect(config.siteMetadata.siteUrl).toBe(SITE_URL)
    })

    it('uses restaurant branding instead of the starter defaults', () => {
        const { title, description, author } = config.siteMetadata

        expect(title).toBe('Restaurant Web App')
        expect(description).not.toMatch(/Gatsby|Kick off your next/)
        expect(author).toBe('Bivek Jang Gurung')
    })

    it('uses a Gatsby 5-compatible sitemap plugin', () => {
        expect(pkg.dependencies['gatsby-plugin-sitemap']).toMatch(/^\^6\./)
    })

    it('excludes non-content routes from the sitemap', () => {
        const plugin = config.plugins.find(
            item => item && item.resolve === 'gatsby-plugin-sitemap'
        )

        expect(plugin).toBeDefined()
        expect(plugin.options.excludes).toEqual(
            expect.arrayContaining(['/404', '/dev-404-page'])
        )
    })

    it('does not rely on deprecated react-helmet', () => {
        expect(config.plugins).not.toContain('gatsby-plugin-react-helmet')
        expect(pkg.dependencies).not.toHaveProperty(
            'gatsby-plugin-react-helmet'
        )
        expect(pkg.dependencies).not.toHaveProperty('react-helmet')
    })

    it('ships robots.txt pointing at the generated sitemap index', () => {
        const robots = fs.readFileSync(
            path.join(__dirname, '..', 'static', 'robots.txt'),
            'utf8'
        )

        expect(robots).toMatch(/^User-agent: \*$/m)
        expect(robots).toMatch(/^Allow: \/$/m)
        expect(robots).not.toMatch(/^Disallow: \/$/m)
        expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap-index.xml`)
    })

    it('ships a default social share image', () => {
        const imagePath = path.join(__dirname, '..', 'static', 'og-image.png')

        expect(fs.existsSync(imagePath)).toBe(true)
        expect(fs.statSync(imagePath).size).toBeGreaterThan(0)
    })
})
