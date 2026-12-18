/**
 * @jest-environment node
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '..')
const pkg = require('../package.json')
const license = fs.readFileSync(path.join(ROOT, 'LICENSE'), 'utf8')
const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8')

describe('Package identity', () => {
    it('no longer carries the Gatsby starter identity', () => {
        expect(pkg.name).toBe('restaurant-webapp-v2')
        expect(pkg.description).not.toMatch(/starter/i)
        expect(pkg.author).toBe('Bivek Jang Gurung')
        expect(pkg.repository.url).toBe(
            'https://github.com/Bivektamu/Restaurant-Webapp-V2.git'
        )
        expect(pkg.bugs.url).toBe(
            'https://github.com/Bivektamu/Restaurant-Webapp-V2/issues'
        )
    })
})

describe('README accuracy', () => {
    it('describes SEO and form handling consistently with the code', () => {
        expect(readme).toMatch(/Gatsby `Head`/)
        expect(readme).toMatch(/Netlify Forms/)
        expect(readme).not.toMatch(/frontend[- ]only/i)
        expect(readme).toMatch(/\/sitemap-index\.xml/)
    })
})

describe('License', () => {
    it('uses MIT consistently across LICENSE, package.json and README', () => {
        expect(pkg.license).toBe('MIT')
        expect(license).toMatch(/^The MIT License \(MIT\)/)
        expect(license).toContain('Copyright (c) 2026 Bivek Jang Gurung')
        expect(license).not.toMatch(/<YEAR>|<OWNER>/)
        expect(readme).toMatch(/MIT License/)
    })
})
